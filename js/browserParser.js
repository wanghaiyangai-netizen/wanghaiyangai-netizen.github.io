(function () {
  const MAX_UNCOMPRESSED_BYTES = 50 * 1024 * 1024; // 50 MB total
  const MAX_SINGLE_FILE_BYTES = 25 * 1024 * 1024; // 25 MB per file (GitHub Blob API safe limit)
  const VALID_CATEGORIES = new Set(['input', 'model', 'process', 'output']);

  function arrayBufferToBase64(buffer) {
    const bytes = new Uint8Array(buffer);
    const chunkSize = 0x8000; // 32 KB chunks prevent call stack overflow
    let binary = '';
    for (let i = 0; i < bytes.length; i += chunkSize) {
      const slice = bytes.subarray(i, i + chunkSize);
      binary += String.fromCharCode.apply(null, slice);
    }
    return btoa(binary);
  }

  function utf8ToBase64(str) {
    const bytes = new TextEncoder().encode(String(str ?? ''));
    return arrayBufferToBase64(bytes.buffer);
  }

  function base64ToUtf8(b64) {
    const clean = String(b64 || '').replace(/\s+/g, '');
    const binary = atob(clean);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new TextDecoder('utf-8').decode(bytes);
  }

  async function fileToBase64(file) {
    const buf = await file.arrayBuffer();
    return arrayBufferToBase64(buf);
  }

  function isHtmlFile(filename) {
    const lower = filename.toLowerCase();
    return lower.endsWith('.html') || lower.endsWith('.htm');
  }

  function shouldIgnoreEntry(entryName) {
    const normalized = entryName.replace(/\\/g, '/');
    const segments = normalized.split('/');
    const base = segments[segments.length - 1] || '';
    return (
      normalized.startsWith('__MACOSX/') ||
      segments.includes('__MACOSX') ||
      base === '.DS_Store' ||
      base.startsWith('._')
    );
  }

  function detectEntryHtml(relativeHtmlFiles) {
    if (!relativeHtmlFiles.length) return null;

    const sorted = [...relativeHtmlFiles].sort((a, b) => {
      const depthA = a.split('/').length;
      const depthB = b.split('/').length;
      if (depthA !== depthB) return depthA - depthB;
      return a.localeCompare(b);
    });

    const rootIndex = sorted.find((f) => /^index\.html?$/i.test(f));
    if (rootIndex) return rootIndex;

    const rootHtml = sorted.find((f) => !f.includes('/') && isHtmlFile(f));
    if (rootHtml) return rootHtml;

    const topFolders = new Set(sorted.map((f) => f.split('/')[0]).filter(Boolean));
    if (topFolders.size === 1) {
      const folder = [...topFolders][0];
      const nestedIndex = sorted.find(
        (f) =>
          f.toLowerCase() === `${folder.toLowerCase()}/index.html` ||
          f.toLowerCase() === `${folder.toLowerCase()}/index.htm`
      );
      if (nestedIndex) return nestedIndex;
    }

    const anyIndex = sorted.find((f) => /(^|\/)index\.html?$/i.test(f));
    if (anyIndex) return anyIndex;

    return sorted[0];
  }

  async function extractWebBundleInBrowser(file, workId) {
    if (!file) throw new Error('请选择网页文件');
    const lowerName = (file.name || '').toLowerCase();

    if (lowerName.endsWith('.html') || lowerName.endsWith('.htm')) {
      const buf = await file.arrayBuffer();
      if (buf.byteLength > MAX_SINGLE_FILE_BYTES) {
        throw new Error('网页文件体积超过 25 MB 上限');
      }
      return {
        entryPath: 'index.html',
        fileCount: 1,
        totalBytes: buf.byteLength,
        files: [
          {
            repoPath: `hosted/${workId}/index.html`,
            base64: arrayBufferToBase64(buf)
          }
        ]
      };
    }

    if (!lowerName.endsWith('.zip')) {
      throw new Error('仅支持上传 .html、.htm 单文件或 .zip 静态网页压缩包');
    }

    if (!window.JSZip) {
      throw new Error('浏览器解压引擎尚未加载完成，请刷新后重试');
    }

    let zip;
    try {
      const zipBuf = await file.arrayBuffer();
      zip = await window.JSZip.loadAsync(zipBuf);
    } catch (_) {
      throw new Error('压缩包解析失败，请确认上传的是有效的 ZIP 文件');
    }

    let totalBytes = 0;
    const files = [];
    const htmlFiles = [];

    const entryKeys = Object.keys(zip.files);
    for (const rawKey of entryKeys) {
      const zipEntry = zip.files[rawKey];
      if (zipEntry.dir) continue;

      const relPath = rawKey.replace(/\\/g, '/').replace(/^\.\//, '');
      if (!relPath || shouldIgnoreEntry(relPath)) continue;

      if (
        relPath.startsWith('/') ||
        relPath.includes('\0') ||
        relPath.split('/').some((seg) => seg === '..' || seg === '.')
      ) {
        throw new Error('检测到不安全的压缩包路径（路径越界拦截）');
      }

      const buf = await zipEntry.async('arraybuffer');
      if (buf.byteLength > MAX_SINGLE_FILE_BYTES) {
        throw new Error(`文件 ${relPath} 超过单文件 25 MB 上限`);
      }
      totalBytes += buf.byteLength;
      if (totalBytes > MAX_UNCOMPRESSED_BYTES) {
        throw new Error('压缩包解压后总体积超过 50 MB 上限');
      }

      files.push({
        repoPath: `hosted/${workId}/${relPath}`,
        base64: arrayBufferToBase64(buf)
      });

      if (isHtmlFile(relPath)) {
        htmlFiles.push(relPath);
      }
    }

    const entryPath = detectEntryHtml(htmlFiles);
    if (!entryPath) {
      throw new Error('压缩包内未找到 HTML 入口文件');
    }

    return {
      entryPath,
      fileCount: files.length,
      totalBytes,
      files
    };
  }

  // --- Workflow Parser (Browser parity with lib/workflowParser.js) ---
  function inferCategory(typeStr = '', labelStr = '') {
    const s = `${typeStr} ${labelStr}`.toLowerCase();
    if (
      /trigger|webhook|start|input|load|checkpoint|image_load|text_input|cron|schedule|manual|fetch|http|rss|read|source/.test(
        s
      )
    ) {
      return 'input';
    }
    if (
      /llm|model|ksampler|sampler|clip|controlnet|vae|gpt|claude|gemini|flux|sdxl|lora|embedding|agent|knowledge|openai|anthropic/.test(
        s
      )
    ) {
      return 'model';
    }
    if (
      /output|save|export|answer|end|reply|respond|preview|publish|notion|slack|email|write|store|send|archive/.test(
        s
      )
    ) {
      return 'output';
    }
    return 'process';
  }

  function summarizeParams(obj) {
    if (!obj || typeof obj !== 'object') return {};
    const result = {};
    const entries = Array.isArray(obj)
      ? obj.map((v, idx) => [`param_${idx + 1}`, v])
      : Object.entries(obj);

    let count = 0;
    for (const [key, val] of entries) {
      if (count >= 14) break;
      if (val === undefined || val === null || val === '') continue;
      if (
        Array.isArray(val) &&
        val.length === 2 &&
        (typeof val[0] === 'string' || typeof val[0] === 'number') &&
        typeof val[1] === 'number'
      ) {
        continue;
      }
      if (typeof val === 'object') {
        const jsonStr = JSON.stringify(val);
        result[key] = jsonStr.length > 160 ? jsonStr.slice(0, 157) + '...' : jsonStr;
      } else {
        const str = String(val);
        result[key] = str.length > 240 ? str.slice(0, 237) + '...' : str;
      }
      count += 1;
    }
    return result;
  }

  function normalizeAndLayout(nodes, edges) {
    if (!nodes.length) return { nodes: [], edges: [] };

    const validCoords = nodes.filter(
      (n) => typeof n.x === 'number' && Number.isFinite(n.x) && typeof n.y === 'number' && Number.isFinite(n.y)
    );
    const allSameCoord =
      validCoords.length > 1 &&
      validCoords.every((n) => n.x === validCoords[0].x && n.y === validCoords[0].y);

    if (validCoords.length >= Math.ceil(nodes.length * 0.7) && !allSameCoord) {
      let minX = Infinity;
      let minY = Infinity;
      for (const n of nodes) {
        if (typeof n.x !== 'number' || !Number.isFinite(n.x)) n.x = 0;
        if (typeof n.y !== 'number' || !Number.isFinite(n.y)) n.y = 0;
        if (n.x < minX) minX = n.x;
        if (n.y < minY) minY = n.y;
      }
      for (const n of nodes) {
        n.x = Math.round(n.x - minX + 60);
        n.y = Math.round(n.y - minY + 60);
      }

      let tooCramped = false;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          if (Math.abs(nodes[i].x - nodes[j].x) < 220 && Math.abs(nodes[i].y - nodes[j].y) < 92) {
            tooCramped = true;
            break;
          }
        }
        if (tooCramped) break;
      }

      if (tooCramped) {
        for (const n of nodes) {
          n.x = Math.round(60 + (n.x - 60) * 1.45);
          n.y = Math.round(60 + (n.y - 60) * 1.45);
        }
      }
    } else {
      const inDegree = new Map();
      const adj = new Map();
      for (const n of nodes) {
        inDegree.set(n.id, 0);
        adj.set(n.id, []);
      }
      for (const e of edges) {
        if (adj.has(e.from) && inDegree.has(e.to)) {
          adj.get(e.from).push(e.to);
          inDegree.set(e.to, inDegree.get(e.to) + 1);
        }
      }
      const depth = new Map();
      const queue = [];
      for (const n of nodes) {
        if ((inDegree.get(n.id) || 0) === 0) {
          depth.set(n.id, 0);
          queue.push(n.id);
        }
      }
      let idx = 0;
      while (idx < queue.length) {
        const curr = queue[idx++];
        const currDepth = depth.get(curr) || 0;
        for (const nxt of adj.get(curr) || []) {
          const prevD = depth.get(nxt) ?? -1;
          if (currDepth + 1 > prevD) depth.set(nxt, currDepth + 1);
          inDegree.set(nxt, inDegree.get(nxt) - 1);
          if (inDegree.get(nxt) <= 0) queue.push(nxt);
        }
      }
      let fallbackDepth = 0;
      for (const n of nodes) {
        if (!depth.has(n.id)) {
          depth.set(n.id, fallbackDepth);
          fallbackDepth = (fallbackDepth + 1) % 3;
        }
      }
      const columns = new Map();
      for (const n of nodes) {
        const d = depth.get(n.id) || 0;
        if (!columns.has(d)) columns.set(d, []);
        columns.get(d).push(n);
      }
      for (const [d, colNodes] of columns.entries()) {
        colNodes.forEach((n, rowIdx) => {
          n.x = 60 + d * 270;
          n.y = 60 + rowIdx * 135;
        });
      }
    }

    for (const n of nodes) {
      if (!VALID_CATEGORIES.has(n.category)) {
        n.category = inferCategory(n.type, n.label);
      }
    }
    return { nodes, edges };
  }

  function parseComfyUI(doc) {
    const nodes = [];
    const edges = [];
    const nodeMap = new Map();

    for (const rawNode of doc.nodes) {
      const id = String(rawNode.id);
      const type = String(rawNode.type || 'ComfyNode');
      const label = String(rawNode.title || rawNode.properties?.['Node name for S&R'] || type);
      let x = null;
      let y = null;
      if (Array.isArray(rawNode.pos) && rawNode.pos.length >= 2) {
        x = Number(rawNode.pos[0]);
        y = Number(rawNode.pos[1]);
      } else if (rawNode.pos && typeof rawNode.pos === 'object') {
        x = Number(rawNode.pos['0'] ?? rawNode.pos.x);
        y = Number(rawNode.pos['1'] ?? rawNode.pos.y);
      }
      const params = {
        ...summarizeParams(rawNode.properties),
        ...summarizeParams(rawNode.widgets_values)
      };
      const node = { id, label, type, category: inferCategory(type, label), x, y, params };
      nodes.push(node);
      nodeMap.set(id, node);
    }

    if (Array.isArray(doc.links)) {
      for (const link of doc.links) {
        if (!Array.isArray(link) || link.length < 5) continue;
        const [linkId, fromNode, , toNode, , dataType] = link;
        const from = String(fromNode);
        const to = String(toNode);
        if (nodeMap.has(from) && nodeMap.has(to)) {
          edges.push({ id: `e_${linkId}`, from, to, label: dataType ? String(dataType) : '' });
        }
      }
    }

    const laid = normalizeAndLayout(nodes, edges);
    return {
      format: 'comfyui',
      nodeCount: laid.nodes.length,
      edgeCount: laid.edges.length,
      nodes: laid.nodes,
      edges: laid.edges,
      metadata: { engine: 'ComfyUI UI Workflow', version: doc.version ?? null }
    };
  }

  function parseComfyApiPrompt(doc) {
    const nodes = [];
    const edges = [];
    const ids = Object.keys(doc);
    const idSet = new Set(ids);

    for (const id of ids) {
      const entry = doc[id];
      const type = String(entry.class_type || 'ComfyNode');
      const label = String(entry._meta?.title || type);
      const inputs = entry.inputs && typeof entry.inputs === 'object' ? entry.inputs : {};
      nodes.push({
        id: String(id),
        label,
        type,
        category: inferCategory(type, label),
        x: null,
        y: null,
        params: summarizeParams(inputs)
      });
      for (const [inputName, inputVal] of Object.entries(inputs)) {
        if (Array.isArray(inputVal) && inputVal.length === 2 && idSet.has(String(inputVal[0]))) {
          edges.push({
            id: `e_${inputVal[0]}_${id}_${inputName}`,
            from: String(inputVal[0]),
            to: String(id),
            label: inputName
          });
        }
      }
    }

    const laid = normalizeAndLayout(nodes, edges);
    return {
      format: 'comfyui-api',
      nodeCount: laid.nodes.length,
      edgeCount: laid.edges.length,
      nodes: laid.nodes,
      edges: laid.edges,
      metadata: { engine: 'ComfyUI API Prompt' }
    };
  }

  function parseN8n(doc) {
    const nodes = [];
    const edges = [];
    const nameToId = new Map();

    doc.nodes.forEach((rawNode, index) => {
      const id = String(rawNode.id || `n8n_${index + 1}`);
      const label = String(rawNode.name || rawNode.type || `Node ${index + 1}`);
      const type = String(rawNode.type || 'n8n-node').replace(/^n8n-nodes-base\./, '');
      let x = null;
      let y = null;
      if (Array.isArray(rawNode.position) && rawNode.position.length >= 2) {
        x = Number(rawNode.position[0]);
        y = Number(rawNode.position[1]);
      }
      nodes.push({
        id,
        label,
        type,
        category: inferCategory(type, label),
        x,
        y,
        params: summarizeParams(rawNode.parameters)
      });
      nameToId.set(rawNode.name || label, id);
    });

    if (doc.connections && typeof doc.connections === 'object') {
      let edgeCounter = 1;
      for (const [sourceName, portMap] of Object.entries(doc.connections)) {
        const fromId = nameToId.get(sourceName);
        if (!fromId || !portMap || typeof portMap !== 'object') continue;
        for (const [portType, branches] of Object.entries(portMap)) {
          if (!Array.isArray(branches)) continue;
          branches.forEach((branch, branchIdx) => {
            if (!Array.isArray(branch)) return;
            for (const conn of branch) {
              if (!conn || !conn.node) continue;
              const toId = nameToId.get(conn.node);
              if (toId) {
                edges.push({
                  id: `e_${edgeCounter++}`,
                  from: fromId,
                  to: toId,
                  label: portType === 'main' ? (branches.length > 1 ? `branch ${branchIdx + 1}` : '') : portType
                });
              }
            }
          });
        }
      }
    }

    const laid = normalizeAndLayout(nodes, edges);
    return {
      format: 'n8n',
      nodeCount: laid.nodes.length,
      edgeCount: laid.edges.length,
      nodes: laid.nodes,
      edges: laid.edges,
      metadata: { engine: 'n8n Automation', name: doc.name || null }
    };
  }

  function parseDify(doc) {
    const graph = doc.workflow?.graph || doc.graph || {};
    const rawNodes = Array.isArray(graph.nodes) ? graph.nodes : [];
    const rawEdges = Array.isArray(graph.edges) ? graph.edges : [];
    const nodes = [];
    const edges = [];
    const nodeIds = new Set();

    rawNodes.forEach((rawNode, index) => {
      const id = String(rawNode.id || `dify_${index + 1}`);
      const data = rawNode.data && typeof rawNode.data === 'object' ? rawNode.data : {};
      const type = String(data.type || rawNode.type || 'dify-node');
      const label = String(data.title || data.label || rawNode.title || type);
      const pos = rawNode.position || data.position || {};
      const x = typeof pos.x === 'number' ? pos.x : null;
      const y = typeof pos.y === 'number' ? pos.y : null;

      const paramSource = { ...data };
      delete paramSource.title;
      delete paramSource.type;
      delete paramSource.selected;

      nodes.push({
        id,
        label,
        type,
        category: inferCategory(type, label),
        x,
        y,
        params: summarizeParams(paramSource)
      });
      nodeIds.add(id);
    });

    rawEdges.forEach((rawEdge, index) => {
      const from = String(rawEdge.source || rawEdge.from || '');
      const to = String(rawEdge.target || rawEdge.to || '');
      if (nodeIds.has(from) && nodeIds.has(to)) {
        edges.push({
          id: String(rawEdge.id || `e_${index + 1}`),
          from,
          to,
          label: rawEdge.data?.sourceType || rawEdge.sourceHandle || ''
        });
      }
    });

    const laid = normalizeAndLayout(nodes, edges);
    return {
      format: 'dify',
      nodeCount: laid.nodes.length,
      edgeCount: laid.edges.length,
      nodes: laid.nodes,
      edges: laid.edges,
      metadata: { engine: 'Dify / DSL Workflow', appName: doc.app?.name || doc.name || null }
    };
  }

  function parseGenericStructured(doc, sourceHint) {
    const nodes = [];
    const edges = [];

    const listCandidate =
      (Array.isArray(doc?.steps) && doc.steps) ||
      (Array.isArray(doc?.stages) && doc.stages) ||
      (Array.isArray(doc?.nodes) && doc.nodes) ||
      (Array.isArray(doc?.tasks) && doc.tasks) ||
      (Array.isArray(doc) && doc) ||
      null;

    if (listCandidate) {
      listCandidate.forEach((item, index) => {
        const id = String(item?.id || `step_${index + 1}`);
        const label = String(
          item?.title || item?.name || item?.label || (typeof item === 'string' ? item : `Step ${index + 1}`)
        );
        const type = String(item?.type || item?.phase || item?.kind || 'stage');
        nodes.push({
          id,
          label,
          type,
          category: inferCategory(type, label),
          x: typeof item?.x === 'number' ? item.x : null,
          y: typeof item?.y === 'number' ? item.y : null,
          params: typeof item === 'object' ? summarizeParams(item) : { value: String(item) }
        });
        if (index > 0 && !Array.isArray(doc?.edges)) {
          edges.push({ id: `e_${index}`, from: nodes[index - 1].id, to: id, label: '' });
        }
      });

      if (Array.isArray(doc?.edges)) {
        const idSet = new Set(nodes.map((n) => n.id));
        doc.edges.forEach((e, idx) => {
          const from = String(e.from || e.source || '');
          const to = String(e.to || e.target || '');
          if (idSet.has(from) && idSet.has(to)) {
            edges.push({ id: String(e.id || `e_${idx + 1}`), from, to, label: e.label ? String(e.label) : '' });
          }
        });
      }
    } else if (doc && typeof doc === 'object') {
      const keys = Object.keys(doc);
      keys.slice(0, 24).forEach((key, index) => {
        const val = doc[key];
        const id = `key_${index + 1}`;
        nodes.push({
          id,
          label: key,
          type: Array.isArray(val) ? `array[${val.length}]` : typeof val,
          category: index === 0 ? 'input' : index === keys.length - 1 ? 'output' : 'process',
          x: null,
          y: null,
          params: typeof val === 'object' && val !== null ? summarizeParams(val) : { value: String(val) }
        });
        if (index > 0) {
          edges.push({ id: `e_${index}`, from: `key_${index}`, to: id, label: '' });
        }
      });
    }

    const laid = normalizeAndLayout(nodes, edges);
    return {
      format: sourceHint || 'generic',
      nodeCount: laid.nodes.length,
      edgeCount: laid.edges.length,
      nodes: laid.nodes,
      edges: laid.edges,
      metadata: { engine: 'Structured Pipeline' }
    };
  }

  function parseWorkflowContent(rawText, filename = '') {
    if (!rawText || typeof rawText !== 'string' || !rawText.trim()) {
      throw new Error('工作流文件内容为空');
    }

    const lower = filename.toLowerCase();
    let doc;

    if (lower.endsWith('.md') || lower.endsWith('.markdown')) {
      const lines = rawText.split(/\r?\n/);
      const sections = [];
      let current = null;
      for (const line of lines) {
        const h = line.match(/^#{1,3}\s+(.+)/);
        if (h) {
          if (current) sections.push(current);
          current = { title: h[1].trim(), type: 'markdown-step', notes: [] };
        } else if (current && line.trim()) {
          current.notes.push(line.trim());
        }
      }
      if (current) sections.push(current);
      const steps = sections.length
        ? sections.map((s) => ({ title: s.title, type: s.type, summary: s.notes.join(' ').slice(0, 220) }))
        : [{ title: filename || 'Markdown Workflow', type: 'markdown', summary: rawText.slice(0, 220) }];
      return parseGenericStructured({ steps }, 'markdown');
    }

    const yamlLoad = window.jsyaml && window.jsyaml.load ? window.jsyaml.load : null;

    if (lower.endsWith('.yaml') || lower.endsWith('.yml')) {
      if (!yamlLoad) throw new Error('YAML 解析器尚未加载');
      try {
        doc = yamlLoad(rawText);
      } catch (e) {
        throw new Error(`YAML 解析失败: ${e.message}`);
      }
    } else if (lower.endsWith('.json')) {
      try {
        doc = JSON.parse(rawText);
      } catch (e) {
        throw new Error(`JSON 解析失败: ${e.message}`);
      }
    } else {
      try {
        doc = JSON.parse(rawText);
      } catch (_) {
        if (!yamlLoad) throw new Error('无法解析工作流文件，请上传合法的 JSON 或 YAML 文件');
        try {
          doc = yamlLoad(rawText);
        } catch (_) {
          throw new Error('无法解析工作流文件，请上传合法的 JSON 或 YAML 文件');
        }
      }
    }

    if (!doc || typeof doc !== 'object') {
      throw new Error('工作流文件内容必须是有效的对象或节点数组');
    }

    if (
      (doc.workflow && doc.workflow.graph && Array.isArray(doc.workflow.graph.nodes)) ||
      (doc.graph && Array.isArray(doc.graph.nodes))
    ) {
      return parseDify(doc);
    }

    if (Array.isArray(doc.nodes) && Array.isArray(doc.links)) {
      return parseComfyUI(doc);
    }

    if (Array.isArray(doc.nodes) && doc.connections && typeof doc.connections === 'object') {
      return parseN8n(doc);
    }

    const vals = Object.values(doc);
    if (
      !Array.isArray(doc) &&
      vals.length > 0 &&
      vals.every((v) => v && typeof v === 'object' && typeof v.class_type === 'string')
    ) {
      return parseComfyApiPrompt(doc);
    }

    return parseGenericStructured(doc, lower.endsWith('.yml') || lower.endsWith('.yaml') ? 'yaml' : 'json');
  }

  window.BrowserShowcaseTools = {
    arrayBufferToBase64,
    utf8ToBase64,
    base64ToUtf8,
    fileToBase64,
    extractWebBundleInBrowser,
    parseWorkflowContent
  };
})();
