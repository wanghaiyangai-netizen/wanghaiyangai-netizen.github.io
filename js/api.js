(function () {
  let localServerAvailable = false;
  let initialized = false;
  let cachedDb = null;

  // In-memory previews for newly uploaded assets during current browser session
  // so GitHub Pages users see new covers/raw workflows immediately before CDN rebuild completes.
  const sessionAssetPreviewMap = new Map();
  const sessionRawTextMap = new Map();

  function getTools() {
    return window.BrowserShowcaseTools;
  }

  function getSync() {
    return window.GitHubSync;
  }

  function resolveUrl(url) {
    if (!url) return '';
    const str = String(url).trim();
    if (!str) return '';
    if (sessionAssetPreviewMap.has(str)) {
      return sessionAssetPreviewMap.get(str);
    }
    if (/^(https?:|data:|blob:|mailto:|#)/i.test(str)) {
      return str;
    }
    return './' + str.replace(/^\.?\//, '');
  }

  function clearSessionCache() {
    cachedDb = null;
  }

  async function init() {
    if (initialized) return getMode();
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 1500);
      const res = await fetch('./api/health', {
        cache: 'no-store',
        signal: controller.signal
      });
      clearTimeout(timer);
      if (res.ok) {
        const data = await res.json();
        localServerAvailable = Boolean(data && data.ok);
      }
    } catch (_) {
      localServerAvailable = false;
    }
    initialized = true;
    return getMode();
  }

  function hasLocalServer() {
    return localServerAvailable;
  }

  function getMode() {
    const sync = getSync();
    if (sync && sync.isActive()) return 'github';
    if (localServerAvailable) return 'local';
    return 'static';
  }

  async function request(url, options = {}) {
    const res = await fetch(resolveUrl(url), options);
    const contentType = res.headers.get('content-type') || '';
    let data = null;
    if (contentType.includes('application/json')) {
      data = await res.json();
    } else {
      data = await res.text();
    }
    if (!res.ok) {
      const msg = (data && data.error) || (typeof data === 'string' && data) || `请求失败 (${res.status})`;
      throw new Error(msg);
    }
    return data;
  }

  function parseListField(val) {
    if (!val) return [];
    if (Array.isArray(val)) return val.map((s) => String(s).trim()).filter(Boolean);
    if (typeof val === 'string') {
      const trimmed = val.trim();
      if (!trimmed) return [];
      if (trimmed.startsWith('[')) {
        try {
          const parsed = JSON.parse(trimmed);
          if (Array.isArray(parsed)) {
            return parsed.map((s) => String(s).trim()).filter(Boolean);
          }
        } catch (_) {}
      }
      return trimmed
        .split(/[,，\n]+/)
        .map((s) => s.trim())
        .filter(Boolean);
    }
    return [];
  }

  function randomHex(len = 6) {
    const arr = new Uint8Array(Math.ceil(len / 2));
    crypto.getRandomValues(arr);
    return Array.from(arr, (b) => b.toString(16).padStart(2, '0'))
      .join('')
      .slice(0, len);
  }

  async function prepareImageUpsert(file, prefix) {
    const tools = getTools();
    const orig = file.name || 'image.png';
    const dotIdx = orig.lastIndexOf('.');
    const ext = dotIdx >= 0 ? orig.slice(dotIdx).toLowerCase() : '.png';
    const allowed = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif', '.svg']);
    const safeExt = allowed.has(ext) ? ext : '.png';
    const filename = `${prefix}-${Date.now()}-${randomHex(6)}${safeExt}`;
    const repoPath = `uploads/covers/${filename}`;
    const publicPath = `/${repoPath}`;
    const base64 = await tools.fileToBase64(file);
    sessionAssetPreviewMap.set(publicPath, URL.createObjectURL(file));
    return { publicPath, repoPath, base64 };
  }

  async function loadDbForWrite() {
    const sync = getSync();
    const cfg = sync.getConfig();
    if (cachedDb) return JSON.parse(JSON.stringify(cachedDb));
    try {
      const remote = await sync.fetchRemoteDb(cfg);
      cachedDb = remote;
      return JSON.parse(JSON.stringify(remote));
    } catch (_) {
      const fallbackUrl = localServerAvailable ? './api/state' : './data/db.json';
      const res = await fetch(fallbackUrl, { cache: 'no-store' });
      if (!res.ok) throw new Error('无法读取当前数据，请先一键推送初始化仓库');
      const data = await res.json();
      cachedDb = data;
      return JSON.parse(JSON.stringify(data));
    }
  }

  async function getState() {
    await init();
    const mode = getMode();

    if (mode === 'github') {
      if (cachedDb) return cachedDb;
      const sync = getSync();
      const cfg = sync.getConfig();
      try {
        cachedDb = await sync.fetchRemoteDb(cfg);
        return cachedDb;
      } catch (err) {
        // Fallback when user saved GitHub config before clicking "push full site"
        if (localServerAvailable) {
          cachedDb = await request('./api/state');
          return cachedDb;
        }
        try {
          cachedDb = await request('./data/db.json');
          return cachedDb;
        } catch (_) {
          throw err;
        }
      }
    }

    if (mode === 'local') {
      return request('./api/state');
    }

    return request('./data/db.json');
  }

  async function updateProfile(formData, onProgress) {
    await init();
    if (getMode() === 'local') {
      return request('./api/profile', { method: 'PUT', body: formData });
    }
    if (getMode() !== 'github') {
      throw new Error('当前为访客只读模式，请先在底部解锁管理员后再修改名片');
    }

    const tools = getTools();
    const sync = getSync();
    const cfg = sync.getConfig();
    const db = await loadDbForWrite();
    const upserts = [];

    let avatarUrl = db.profile.avatarUrl;
    const avatarFile = formData.get('avatar');
    if (avatarFile instanceof File && avatarFile.size > 0) {
      const img = await prepareImageUpsert(avatarFile, 'avatar');
      avatarUrl = img.publicPath;
      upserts.push({ path: img.repoPath, base64: img.base64 });
    }

    let links = db.profile.links;
    const rawLinks = formData.get('links');
    if (typeof rawLinks === 'string') {
      try {
        const parsed = JSON.parse(rawLinks);
        if (Array.isArray(parsed)) {
          links = parsed
            .filter((l) => l && l.label && l.url)
            .map((l) => ({ label: String(l.label).trim(), url: String(l.url).trim() }));
        }
      } catch (_) {}
    }

    const name = formData.get('name');
    const role = formData.get('role');
    const bio = formData.get('bio');
    const location = formData.get('location');
    const availability = formData.get('availability');
    const skills = formData.get('skills');

    db.profile = {
      ...db.profile,
      name: name !== null ? String(name).trim() || db.profile.name : db.profile.name,
      role: role !== null ? String(role).trim() : db.profile.role,
      bio: bio !== null ? String(bio).trim() : db.profile.bio,
      location: location !== null ? String(location).trim() : db.profile.location,
      availability: availability !== null ? String(availability).trim() : db.profile.availability,
      skills: skills !== null ? parseListField(skills) : db.profile.skills,
      links,
      avatarUrl
    };

    upserts.push({
      path: 'data/db.json',
      base64: tools.utf8ToBase64(JSON.stringify(db, null, 2))
    });

    await sync.commitChanges(cfg, {
      message: 'chore: update creator profile',
      upserts,
      onProgress
    });
    cachedDb = db;
    return { profile: db.profile };
  }

  async function createWork(formData, onProgress) {
    await init();
    if (getMode() === 'local') {
      return request('./api/works', { method: 'POST', body: formData });
    }
    if (getMode() !== 'github') {
      throw new Error('当前为访客只读模式，请先解锁管理员权限');
    }

    const tools = getTools();
    const sync = getSync();
    const cfg = sync.getConfig();
    const db = await loadDbForWrite();

    const title = String(formData.get('title') || '').trim();
    if (!title) throw new Error('请填写作品名称');

    const id = `work-${Date.now()}-${randomHex(6)}`;
    const sourceType = formData.get('sourceType') === 'url' ? 'url' : 'upload';
    const upserts = [];

    let entryUrl = '';
    let externalUrl = '';
    let fileCount = 0;
    let totalBytes = 0;

    if (sourceType === 'upload') {
      const bundleFile = formData.get('bundle');
      if (!(bundleFile instanceof File) || bundleFile.size === 0) {
        throw new Error('请上传 .html 单文件或 .zip 静态网页压缩包');
      }
      if (onProgress) onProgress('正在浏览器端解析网页压缩包...');
      const extracted = await tools.extractWebBundleInBrowser(bundleFile, id);
      entryUrl = `/hosted/${id}/${extracted.entryPath}`;
      fileCount = extracted.fileCount;
      totalBytes = extracted.totalBytes;
      for (const f of extracted.files) {
        upserts.push({ path: f.repoPath, base64: f.base64 });
      }
    } else {
      externalUrl = String(formData.get('externalUrl') || '').trim();
      if (!/^https?:\/\/.+/i.test(externalUrl)) {
        throw new Error('请填写有效的网页地址（需以 http:// 或 https:// 开头）');
      }
      entryUrl = externalUrl;
    }

    let coverUrl = '';
    const coverFile = formData.get('cover');
    if (coverFile instanceof File && coverFile.size > 0) {
      const img = await prepareImageUpsert(coverFile, 'work-cover');
      coverUrl = img.publicPath;
      upserts.push({ path: img.repoPath, base64: img.base64 });
    }

    const newWork = {
      id,
      title,
      subtitle: String(formData.get('subtitle') || '').trim(),
      description: String(formData.get('description') || '').trim(),
      sourceType,
      entryUrl,
      externalUrl,
      coverUrl,
      tags: parseListField(formData.get('tags')),
      techStack: parseListField(formData.get('techStack')),
      fileCount,
      totalBytes,
      linkedWorkflowId: String(formData.get('linkedWorkflowId') || '').trim(),
      featured: false,
      createdAt: new Date().toISOString()
    };

    if (newWork.linkedWorkflowId) {
      const linkedWf = db.workflows.find((w) => w.id === newWork.linkedWorkflowId);
      if (linkedWf && !linkedWf.linkedWorkId) {
        linkedWf.linkedWorkId = newWork.id;
      }
    }

    db.works.unshift(newWork);
    upserts.push({
      path: 'data/db.json',
      base64: tools.utf8ToBase64(JSON.stringify(db, null, 2))
    });

    await sync.commitChanges(cfg, {
      message: `feat: add work "${title}"`,
      upserts,
      onProgress
    });
    cachedDb = db;
    return { work: newWork };
  }

  async function updateWork(id, formData, onProgress) {
    await init();
    if (getMode() === 'local') {
      return request(`./api/works/${encodeURIComponent(id)}`, { method: 'PUT', body: formData });
    }
    if (getMode() !== 'github') {
      throw new Error('当前为访客只读模式，请先解锁管理员权限');
    }

    const tools = getTools();
    const sync = getSync();
    const cfg = sync.getConfig();
    const db = await loadDbForWrite();

    const idx = db.works.findIndex((w) => w.id === id);
    if (idx === -1) throw new Error('未找到该作品');
    const existing = db.works[idx];

    const sourceType = formData.get('sourceType')
      ? formData.get('sourceType') === 'url'
        ? 'url'
        : 'upload'
      : existing.sourceType;

    const upserts = [];
    const deletePrefixes = [];
    let entryUrl = existing.entryUrl;
    let externalUrl = existing.externalUrl;
    let fileCount = existing.fileCount;
    let totalBytes = existing.totalBytes;

    const bundleFile = formData.get('bundle');
    if (sourceType === 'upload' && bundleFile instanceof File && bundleFile.size > 0) {
      if (onProgress) onProgress('正在解析更新后的网页文件包...');
      deletePrefixes.push(`hosted/${existing.id}`);
      const extracted = await tools.extractWebBundleInBrowser(bundleFile, existing.id);
      entryUrl = `/hosted/${existing.id}/${extracted.entryPath}`;
      externalUrl = '';
      fileCount = extracted.fileCount;
      totalBytes = extracted.totalBytes;
      for (const f of extracted.files) {
        upserts.push({ path: f.repoPath, base64: f.base64 });
      }
    } else if (sourceType === 'url') {
      const nextUrl = String(formData.get('externalUrl') || existing.externalUrl || '').trim();
      if (!/^https?:\/\/.+/i.test(nextUrl)) {
        throw new Error('请填写有效的网页地址（需以 http:// 或 https:// 开头）');
      }
      externalUrl = nextUrl;
      entryUrl = nextUrl;
    }

    let coverUrl = existing.coverUrl;
    const coverFile = formData.get('cover');
    if (coverFile instanceof File && coverFile.size > 0) {
      const img = await prepareImageUpsert(coverFile, 'work-cover');
      coverUrl = img.publicPath;
      upserts.push({ path: img.repoPath, base64: img.base64 });
    }

    const titleVal = formData.get('title');
    const subtitleVal = formData.get('subtitle');
    const descVal = formData.get('description');
    const tagsVal = formData.get('tags');
    const techVal = formData.get('techStack');
    const linkedWfVal = formData.get('linkedWorkflowId');

    const updated = {
      ...existing,
      title: titleVal !== null ? String(titleVal).trim() || existing.title : existing.title,
      subtitle: subtitleVal !== null ? String(subtitleVal).trim() : existing.subtitle,
      description: descVal !== null ? String(descVal).trim() : existing.description,
      sourceType,
      entryUrl,
      externalUrl,
      coverUrl,
      tags: tagsVal !== null ? parseListField(tagsVal) : existing.tags,
      techStack: techVal !== null ? parseListField(techVal) : existing.techStack,
      fileCount,
      totalBytes,
      linkedWorkflowId: linkedWfVal !== null ? String(linkedWfVal).trim() : existing.linkedWorkflowId,
      updatedAt: new Date().toISOString()
    };

    db.works[idx] = updated;
    upserts.push({
      path: 'data/db.json',
      base64: tools.utf8ToBase64(JSON.stringify(db, null, 2))
    });

    await sync.commitChanges(cfg, {
      message: `chore: update work "${updated.title}"`,
      upserts,
      deletePrefixes,
      onProgress
    });
    cachedDb = db;
    return { work: updated };
  }

  async function deleteWork(id, onProgress) {
    await init();
    if (getMode() === 'local') {
      return request(`./api/works/${encodeURIComponent(id)}`, { method: 'DELETE' });
    }
    if (getMode() !== 'github') {
      throw new Error('当前为访客只读模式，请先解锁管理员权限');
    }

    const tools = getTools();
    const sync = getSync();
    const cfg = sync.getConfig();
    const db = await loadDbForWrite();

    const idx = db.works.findIndex((w) => w.id === id);
    if (idx === -1) throw new Error('未找到该作品');
    const [removed] = db.works.splice(idx, 1);

    for (const wf of db.workflows) {
      if (wf.linkedWorkId === removed.id) wf.linkedWorkId = '';
    }

    await sync.commitChanges(cfg, {
      message: `chore: remove work "${removed.title}"`,
      upserts: [
        {
          path: 'data/db.json',
          base64: tools.utf8ToBase64(JSON.stringify(db, null, 2))
        }
      ],
      deletePrefixes: [`hosted/${removed.id}`],
      onProgress
    });
    cachedDb = db;
    return { deleted: removed.id };
  }

  async function parseWorkflowFile(file) {
    await init();
    if (getMode() === 'local') {
      const fd = new FormData();
      fd.append('workflowFile', file);
      return request('./api/workflows/parse', { method: 'POST', body: fd });
    }

    const rawText = await file.text();
    const graph = getTools().parseWorkflowContent(rawText, file.name);
    return {
      filename: file.name,
      format: graph.format,
      nodeCount: graph.nodeCount,
      edgeCount: graph.edgeCount,
      graph
    };
  }

  async function buildStepsForGitHub(rawSteps, stepImages, stepImageIndices) {
    let parsed = [];
    if (typeof rawSteps === 'string') {
      try {
        parsed = JSON.parse(rawSteps);
      } catch (_) {
        parsed = [];
      }
    } else if (Array.isArray(rawSteps)) {
      parsed = rawSteps;
    }

    const uploadedByIdx = new Map();
    const extraUpserts = [];

    for (let i = 0; i < stepImages.length; i++) {
      const file = stepImages[i];
      if (!(file instanceof File) || file.size === 0) continue;
      const targetIdx = stepImageIndices[i] !== undefined ? Number(stepImageIndices[i]) : i;
      const img = await prepareImageUpsert(file, 'step');
      uploadedByIdx.set(targetIdx, img.publicPath);
      extraUpserts.push({ path: img.repoPath, base64: img.base64 });
    }

    const steps = parsed
      .map((step, i) => {
        if (!step || typeof step !== 'object') return null;
        const title = String(step.title || '').trim();
        const description = String(step.description || '').trim();
        const prompt = String(step.prompt || '').trim();
        const phase = String(step.phase || `步骤 ${String(i + 1).padStart(2, '0')}`).trim();
        const imageUrl = uploadedByIdx.has(i) ? uploadedByIdx.get(i) : String(step.imageUrl || '').trim();
        if (!title && !description && !prompt && !imageUrl) return null;
        return {
          id: String(step.id || `step-${i + 1}`),
          phase,
          title: title || `步骤 ${i + 1}`,
          description,
          prompt,
          imageUrl
        };
      })
      .filter(Boolean);

    return { steps, extraUpserts };
  }

  async function createWorkflow(formData, onProgress) {
    await init();
    if (getMode() === 'local') {
      return request('./api/workflows', { method: 'POST', body: formData });
    }
    if (getMode() !== 'github') {
      throw new Error('当前为访客只读模式，请先解锁管理员权限');
    }

    const tools = getTools();
    const sync = getSync();
    const cfg = sync.getConfig();
    const db = await loadDbForWrite();

    const title = String(formData.get('title') || '').trim();
    if (!title) throw new Error('请填写工作流名称');

    const id = `wf-${Date.now()}-${randomHex(6)}`;
    const wfFile = formData.get('workflowFile');
    const coverFile = formData.get('cover');
    const stepImages = formData.getAll('stepImages');
    const stepImageIndices = formData.getAll('stepImageIndices');

    const { steps, extraUpserts } = await buildStepsForGitHub(
      formData.get('steps'),
      stepImages,
      stepImageIndices
    );

    const hasWfFile = wfFile instanceof File && wfFile.size > 0;
    if (!hasWfFile && steps.length === 0) {
      throw new Error('请至少上传工作流配置文件（JSON/YAML）或添加 1 条图文流程步骤');
    }

    const upserts = [...extraUpserts];
    let fileName = '';
    let storedFile = '';
    let format = 'sop';
    let graph = { nodes: [], edges: [] };
    let nodeCount = 0;
    let edgeCount = 0;

    if (hasWfFile) {
      fileName = wfFile.name;
      const rawText = await wfFile.text();
      const parsed = tools.parseWorkflowContent(rawText, fileName);
      format = parsed.format;
      graph = parsed;
      nodeCount = parsed.nodeCount;
      edgeCount = parsed.edgeCount;

      const dotIdx = fileName.lastIndexOf('.');
      const ext = dotIdx >= 0 ? fileName.slice(dotIdx).toLowerCase() : '.json';
      storedFile = `${id}${ext}`;
      sessionRawTextMap.set(storedFile, rawText);
      upserts.push({
        path: `uploads/workflows/${storedFile}`,
        base64: tools.utf8ToBase64(rawText)
      });
    } else {
      const synthetic = tools.parseWorkflowContent(
        JSON.stringify({ steps: steps.map((s) => ({ title: s.title, type: s.phase, description: s.description })) }),
        'sop.json'
      );
      graph = synthetic;
      nodeCount = synthetic.nodeCount;
      edgeCount = synthetic.edgeCount;
    }

    let coverUrl = '';
    if (coverFile instanceof File && coverFile.size > 0) {
      const img = await prepareImageUpsert(coverFile, 'wf-cover');
      coverUrl = img.publicPath;
      upserts.push({ path: img.repoPath, base64: img.base64 });
    }

    const newWorkflow = {
      id,
      title,
      summary: String(formData.get('summary') || '').trim(),
      platform: String(formData.get('platform') || (format === 'sop' ? '图文 SOP' : format.toUpperCase())).trim(),
      format,
      fileName,
      storedFile,
      coverUrl,
      nodeCount,
      edgeCount,
      graph,
      tags: parseListField(formData.get('tags')),
      linkedWorkId: String(formData.get('linkedWorkId') || '').trim(),
      steps,
      createdAt: new Date().toISOString()
    };

    if (newWorkflow.linkedWorkId) {
      const linkedWork = db.works.find((w) => w.id === newWorkflow.linkedWorkId);
      if (linkedWork && !linkedWork.linkedWorkflowId) {
        linkedWork.linkedWorkflowId = newWorkflow.id;
      }
    }

    db.workflows.unshift(newWorkflow);
    upserts.push({
      path: 'data/db.json',
      base64: tools.utf8ToBase64(JSON.stringify(db, null, 2))
    });

    await sync.commitChanges(cfg, {
      message: `feat: add workflow "${title}"`,
      upserts,
      onProgress
    });
    cachedDb = db;
    return { workflow: newWorkflow };
  }

  async function updateWorkflow(id, formData, onProgress) {
    await init();
    if (getMode() === 'local') {
      return request(`./api/workflows/${encodeURIComponent(id)}`, { method: 'PUT', body: formData });
    }
    if (getMode() !== 'github') {
      throw new Error('当前为访客只读模式，请先解锁管理员权限');
    }

    const tools = getTools();
    const sync = getSync();
    const cfg = sync.getConfig();
    const db = await loadDbForWrite();

    const idx = db.workflows.findIndex((w) => w.id === id);
    if (idx === -1) throw new Error('未找到该工作流');
    const existing = db.workflows[idx];

    const upserts = [];
    const deletePrefixes = [];

    let steps = existing.steps || [];
    const rawSteps = formData.get('steps');
    if (rawSteps !== null) {
      const res = await buildStepsForGitHub(
        rawSteps,
        formData.getAll('stepImages'),
        formData.getAll('stepImageIndices')
      );
      steps = res.steps;
      upserts.push(...res.extraUpserts);
    }

    let fileName = existing.fileName;
    let storedFile = existing.storedFile;
    let format = existing.format;
    let graph = existing.graph;
    let nodeCount = existing.nodeCount;
    let edgeCount = existing.edgeCount;

    const wfFile = formData.get('workflowFile');
    if (wfFile instanceof File && wfFile.size > 0) {
      fileName = wfFile.name;
      const rawText = await wfFile.text();
      const parsed = tools.parseWorkflowContent(rawText, fileName);
      format = parsed.format;
      graph = parsed;
      nodeCount = parsed.nodeCount;
      edgeCount = parsed.edgeCount;

      const dotIdx = fileName.lastIndexOf('.');
      const ext = dotIdx >= 0 ? fileName.slice(dotIdx).toLowerCase() : '.json';
      if (existing.storedFile) {
        deletePrefixes.push(`uploads/workflows/${existing.storedFile}`);
      }
      storedFile = `${existing.id}${ext}`;
      sessionRawTextMap.set(storedFile, rawText);
      upserts.push({
        path: `uploads/workflows/${storedFile}`,
        base64: tools.utf8ToBase64(rawText)
      });
    } else if (!storedFile && steps.length > 0) {
      const synthetic = tools.parseWorkflowContent(
        JSON.stringify({ steps: steps.map((s) => ({ title: s.title, type: s.phase, description: s.description })) }),
        'sop.json'
      );
      graph = synthetic;
      nodeCount = synthetic.nodeCount;
      edgeCount = synthetic.edgeCount;
    }

    let coverUrl = existing.coverUrl;
    const coverFile = formData.get('cover');
    if (coverFile instanceof File && coverFile.size > 0) {
      const img = await prepareImageUpsert(coverFile, 'wf-cover');
      coverUrl = img.publicPath;
      upserts.push({ path: img.repoPath, base64: img.base64 });
    }

    const titleVal = formData.get('title');
    const summaryVal = formData.get('summary');
    const platformVal = formData.get('platform');
    const tagsVal = formData.get('tags');
    const linkedWorkVal = formData.get('linkedWorkId');

    const updated = {
      ...existing,
      title: titleVal !== null ? String(titleVal).trim() || existing.title : existing.title,
      summary: summaryVal !== null ? String(summaryVal).trim() : existing.summary,
      platform: platformVal !== null ? String(platformVal).trim() || existing.platform : existing.platform,
      format,
      fileName,
      storedFile,
      coverUrl,
      nodeCount,
      edgeCount,
      graph,
      tags: tagsVal !== null ? parseListField(tagsVal) : existing.tags,
      linkedWorkId: linkedWorkVal !== null ? String(linkedWorkVal).trim() : existing.linkedWorkId,
      steps,
      updatedAt: new Date().toISOString()
    };

    db.workflows[idx] = updated;
    upserts.push({
      path: 'data/db.json',
      base64: tools.utf8ToBase64(JSON.stringify(db, null, 2))
    });

    await sync.commitChanges(cfg, {
      message: `chore: update workflow "${updated.title}"`,
      upserts,
      deletePrefixes,
      onProgress
    });
    cachedDb = db;
    return { workflow: updated };
  }

  async function deleteWorkflow(id, onProgress) {
    await init();
    if (getMode() === 'local') {
      return request(`./api/workflows/${encodeURIComponent(id)}`, { method: 'DELETE' });
    }
    if (getMode() !== 'github') {
      throw new Error('当前为访客只读模式，请先解锁管理员权限');
    }

    const tools = getTools();
    const sync = getSync();
    const cfg = sync.getConfig();
    const db = await loadDbForWrite();

    const idx = db.workflows.findIndex((w) => w.id === id);
    if (idx === -1) throw new Error('未找到该工作流');
    const [removed] = db.workflows.splice(idx, 1);

    for (const work of db.works) {
      if (work.linkedWorkflowId === removed.id) work.linkedWorkflowId = '';
    }

    const deletePrefixes = [];
    if (removed.storedFile) {
      deletePrefixes.push(`uploads/workflows/${removed.storedFile}`);
    }

    await sync.commitChanges(cfg, {
      message: `chore: remove workflow "${removed.title}"`,
      upserts: [
        {
          path: 'data/db.json',
          base64: tools.utf8ToBase64(JSON.stringify(db, null, 2))
        }
      ],
      deletePrefixes,
      onProgress
    });
    cachedDb = db;
    return { deleted: removed.id };
  }

  async function getWorkflowRaw(wf) {
    await init();
    if (!wf || typeof wf !== 'object') {
      return request(`./api/workflows/${encodeURIComponent(wf)}/raw`);
    }

    if (wf.storedFile) {
      if (sessionRawTextMap.has(wf.storedFile)) {
        return {
          filename: wf.fileName || wf.storedFile,
          format: wf.format,
          content: sessionRawTextMap.get(wf.storedFile)
        };
      }
      if (getMode() === 'local') {
        return request(`./api/workflows/${encodeURIComponent(wf.id)}/raw`);
      }
      if (getMode() === 'github') {
        try {
          const content = await getSync().fetchRemoteTextFile(
            getSync().getConfig(),
            `uploads/workflows/${wf.storedFile}`
          );
          return { filename: wf.fileName || wf.storedFile, format: wf.format, content };
        } catch (_) {}
      }
      const res = await fetch(resolveUrl(`/uploads/workflows/${wf.storedFile}`));
      if (!res.ok) throw new Error('无法读取工作流源文件');
      return {
        filename: wf.fileName || wf.storedFile,
        format: wf.format,
        content: await res.text()
      };
    }

    const exportPayload = {
      title: wf.title,
      platform: wf.platform,
      summary: wf.summary,
      tags: wf.tags,
      steps: wf.steps || []
    };
    return {
      filename: `${wf.id}-sop.json`,
      format: 'json',
      content: JSON.stringify(exportPayload, null, 2)
    };
  }

  async function downloadWorkflow(wf) {
    const raw = await getWorkflowRaw(wf);
    const blob = new Blob([raw.content], { type: 'application/octet-stream' });
    const blobUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = blobUrl;
    a.download = raw.filename || `${wf.id}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(blobUrl), 2000);
  }

  async function getStaticFilesList() {
    const data = await request('./api/static-files-list');
    return data.files || [];
  }

  async function publishToPages() {
    return request('./api/publish-pages', { method: 'POST' });
  }

  window.ShowcaseAPI = {
    init,
    getMode,
    hasLocalServer,
    resolveUrl,
    clearSessionCache,
    getState,
    updateProfile,
    createWork,
    updateWork,
    deleteWork,
    parseWorkflowFile,
    createWorkflow,
    updateWorkflow,
    deleteWorkflow,
    getWorkflowRaw,
    downloadWorkflow,
    getStaticFilesList,
    publishToPages
  };
})();
