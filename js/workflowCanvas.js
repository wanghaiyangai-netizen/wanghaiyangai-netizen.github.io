(function () {
  const NODE_WIDTH = 224;
  const NODE_HEIGHT = 82;

  const CATEGORY_NAMES = {
    input: '输入 / 触发',
    model: '模型 / 智能体',
    process: '逻辑 / 处理',
    output: '输出 / 归档'
  };

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  class WorkflowCanvas {
    constructor(containerEl, inspectorEl, onCopyCallback) {
      this.container = containerEl;
      this.inspector = inspectorEl;
      this.onCopy = onCopyCallback || (() => {});
      this.graph = { nodes: [], edges: [] };
      this.scale = 1;
      this.panX = 0;
      this.panY = 0;
      this.selectedNodeId = null;
      this.dragging = false;
      this.dragStartX = 0;
      this.dragStartY = 0;

      this.stage = document.createElement('div');
      this.stage.className = 'wf-canvas-stage';
      this.container.appendChild(this.stage);

      this.bindPanZoom();
    }

    bindPanZoom() {
      this.container.addEventListener('pointerdown', (e) => {
        if (e.target.closest('.wf-node-card') || e.target.closest('.wf-canvas-controls')) return;
        this.dragging = true;
        this.dragStartX = e.clientX - this.panX;
        this.dragStartY = e.clientY - this.panY;
      });

      window.addEventListener('pointermove', (e) => {
        if (!this.dragging) return;
        this.panX = e.clientX - this.dragStartX;
        this.panY = e.clientY - this.dragStartY;
        this.applyTransform();
      });

      window.addEventListener('pointerup', () => {
        this.dragging = false;
      });

      this.container.addEventListener(
        'wheel',
        (e) => {
          e.preventDefault();
          const delta = e.deltaY < 0 ? 0.1 : -0.1;
          const nextScale = Math.max(0.28, Math.min(1.85, this.scale + delta));
          const rect = this.container.getBoundingClientRect();
          const mx = e.clientX - rect.left;
          const my = e.clientY - rect.top;
          const ratio = nextScale / this.scale;
          this.panX = mx - (mx - this.panX) * ratio;
          this.panY = my - (my - this.panY) * ratio;
          this.scale = nextScale;
          this.applyTransform();
        },
        { passive: false }
      );
    }

    applyTransform() {
      this.stage.style.transform = `translate(${this.panX}px, ${this.panY}px) scale(${this.scale})`;
    }

    zoomBy(delta) {
      const next = Math.max(0.28, Math.min(1.85, this.scale + delta));
      const rect = this.container.getBoundingClientRect();
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const ratio = next / this.scale;
      this.panX = cx - (cx - this.panX) * ratio;
      this.panY = cy - (cy - this.panY) * ratio;
      this.scale = next;
      this.applyTransform();
    }

    fitToView() {
      const nodes = this.graph.nodes || [];
      if (!nodes.length) {
        this.scale = 1;
        this.panX = 0;
        this.panY = 0;
        this.applyTransform();
        return;
      }

      let minX = Infinity,
        minY = Infinity,
        maxX = -Infinity,
        maxY = -Infinity;
      for (const n of nodes) {
        if (n.x < minX) minX = n.x;
        if (n.y < minY) minY = n.y;
        if (n.x + NODE_WIDTH > maxX) maxX = n.x + NODE_WIDTH;
        if (n.y + NODE_HEIGHT > maxY) maxY = n.y + NODE_HEIGHT;
      }

      const graphW = Math.max(240, maxX - minX + 120);
      const graphH = Math.max(180, maxY - minY + 120);
      const rect = this.container.getBoundingClientRect();
      const vw = Math.max(300, rect.width);
      const vh = Math.max(260, rect.height);

      const scale = Math.min(1.05, Math.max(0.32, Math.min((vw - 60) / graphW, (vh - 60) / graphH)));
      this.scale = Number(scale.toFixed(3));
      this.panX = Math.round((vw - (maxX - minX) * this.scale) / 2 - minX * this.scale);
      this.panY = Math.round((vh - (maxY - minY) * this.scale) / 2 - minY * this.scale);
      this.applyTransform();
    }

    render(graph) {
      this.graph = graph && Array.isArray(graph.nodes) ? graph : { nodes: [], edges: [] };
      this.stage.innerHTML = '';
      this.selectedNodeId = null;

      const nodes = this.graph.nodes || [];
      const edges = this.graph.edges || [];

      if (!nodes.length) {
        this.stage.innerHTML = '';
        this.renderInspector(null);
        return;
      }

      let maxX = 800;
      let maxY = 500;
      nodes.forEach((n) => {
        maxX = Math.max(maxX, n.x + NODE_WIDTH + 120);
        maxY = Math.max(maxY, n.y + NODE_HEIGHT + 120);
      });

      const svgNS = 'http://www.w3.org/2000/svg';
      const svg = document.createElementNS(svgNS, 'svg');
      svg.setAttribute('class', 'wf-edges-svg');
      svg.setAttribute('width', String(maxX));
      svg.setAttribute('height', String(maxY));

      const defs = document.createElementNS(svgNS, 'defs');
      const marker = document.createElementNS(svgNS, 'marker');
      marker.setAttribute('id', 'wf-arrow');
      marker.setAttribute('viewBox', '0 0 10 10');
      marker.setAttribute('refX', '8');
      marker.setAttribute('refY', '5');
      marker.setAttribute('markerWidth', '6');
      marker.setAttribute('markerHeight', '6');
      marker.setAttribute('orient', 'auto-start-reverse');
      const arrowPath = document.createElementNS(svgNS, 'path');
      arrowPath.setAttribute('d', 'M 0 1 L 10 5 L 0 9 z');
      arrowPath.setAttribute('fill', 'currentColor');
      marker.appendChild(arrowPath);
      defs.appendChild(marker);
      svg.appendChild(defs);

      const nodeById = new Map(nodes.map((n) => [n.id, n]));
      this.edgeElements = [];

      for (const edge of edges) {
        const fromNode = nodeById.get(edge.from);
        const toNode = nodeById.get(edge.to);
        if (!fromNode || !toNode) continue;

        const x1 = fromNode.x + NODE_WIDTH;
        const y1 = fromNode.y + NODE_HEIGHT / 2;
        const x2 = toNode.x;
        const y2 = toNode.y + NODE_HEIGHT / 2;
        const dx = Math.max(54, Math.abs(x2 - x1) * 0.48);

        const path = document.createElementNS(svgNS, 'path');
        path.setAttribute('class', 'wf-edge-path');
        path.setAttribute('d', `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`);
        path.setAttribute('marker-end', 'url(#wf-arrow)');
        path.dataset.from = edge.from;
        path.dataset.to = edge.to;
        svg.appendChild(path);
        this.edgeElements.push(path);

        if (edge.label) {
          const text = document.createElementNS(svgNS, 'text');
          text.setAttribute('class', 'wf-edge-label');
          text.setAttribute('x', String((x1 + x2) / 2));
          text.setAttribute('y', String((y1 + y2) / 2 - 7));
          text.setAttribute('text-anchor', 'middle');
          text.textContent = edge.label.slice(0, 18);
          svg.appendChild(text);
        }
      }

      this.stage.appendChild(svg);
      this.nodeElements = new Map();

      for (const node of nodes) {
        const card = document.createElement('div');
        card.className = 'wf-node-card';
        card.dataset.category = node.category || 'process';
        card.dataset.nodeId = node.id;
        card.style.left = `${node.x}px`;
        card.style.top = `${node.y}px`;

        const paramCount = node.params ? Object.keys(node.params).length : 0;
        const catLabel = CATEGORY_NAMES[node.category] || '节点';

        card.innerHTML = `
          <div class="wf-node-header">
            <span>${escapeHtml(catLabel)}</span>
            <span>#${escapeHtml(node.id)}</span>
          </div>
          <div class="wf-node-body">
            <div class="wf-node-title" title="${escapeHtml(node.label)}">${escapeHtml(node.label)}</div>
            <div class="wf-node-meta">${escapeHtml(node.type)} · ${paramCount} 项参数</div>
          </div>
        `;

        card.addEventListener('click', (e) => {
          e.stopPropagation();
          this.selectNode(node.id);
        });

        this.stage.appendChild(card);
        this.nodeElements.set(node.id, card);
      }

      // Auto-select first node so inspector immediately displays helpful detail
      this.selectNode(nodes[0].id);
      requestAnimationFrame(() => this.fitToView());
    }

    selectNode(nodeId) {
      this.selectedNodeId = nodeId;
      for (const [id, el] of this.nodeElements.entries()) {
        el.classList.toggle('selected', id === nodeId);
      }
      for (const path of this.edgeElements || []) {
        const active = path.dataset.from === nodeId || path.dataset.to === nodeId;
        path.classList.toggle('highlighted', active);
      }
      const node = (this.graph.nodes || []).find((n) => n.id === nodeId) || null;
      this.renderInspector(node);
    }

    renderInspector(node) {
      if (!this.inspector) return;
      if (!node) {
        this.inspector.innerHTML = `
          <div class="notes-label">节点检查器 · Node Inspector</div>
          <p class="field-hint">点击画布中的任意节点，即可查看其类型、输入参数与提示词配置。</p>
        `;
        return;
      }

      const params = node.params && typeof node.params === 'object' ? Object.entries(node.params) : [];
      const catLabel = CATEGORY_NAMES[node.category] || '节点';

      this.inspector.innerHTML = `
        <div class="notes-label">节点检查器 · #${escapeHtml(node.id)}</div>
        <h3 style="font-size:1.05rem;font-weight:600;margin-bottom:4px;">${escapeHtml(node.label)}</h3>
        <div style="font-family:var(--font-mono);font-size:0.75rem;color:var(--accent);margin-bottom:12px;">
          ${escapeHtml(catLabel)} · ${escapeHtml(node.type)}
        </div>
        <div class="notes-label">参数与配置 (${params.length})</div>
        <div class="inspector-param-list" id="inspector-params-box">
          ${
            params.length
              ? params
                  .map(
                    ([k, v], idx) => `
                <div class="inspector-param-item">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                    <span class="inspector-param-key">${escapeHtml(k)}</span>
                    <button type="button" class="btn btn-ghost btn-sm copy-param-btn" data-param-idx="${idx}" style="padding:2px 6px;font-size:0.7rem;">复制</button>
                  </div>
                  <div class="inspector-param-val">${escapeHtml(v)}</div>
                </div>
              `
                  )
                  .join('')
              : '<p class="field-hint">该节点无额外文本参数，主要承担连线编排作用。</p>'
          }
        </div>
      `;

      this.inspector.querySelectorAll('.copy-param-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.paramIdx);
          const entry = params[idx];
          if (entry) {
            navigator.clipboard?.writeText(String(entry[1]));
            this.onCopy('已复制节点参数');
          }
        });
      });
    }
  }

  // Generate compact miniature SVG preview for workflow gallery cards
  function renderMiniTopologySvg(graph) {
    const nodes = (graph && graph.nodes) || [];
    const edges = (graph && graph.edges) || [];
    if (!nodes.length) {
      return `<div class="card-fallback-label">Workflow Steps</div>`;
    }

    let minX = Infinity,
      minY = Infinity,
      maxX = -Infinity,
      maxY = -Infinity;
    nodes.forEach((n) => {
      minX = Math.min(minX, n.x);
      minY = Math.min(minY, n.y);
      maxX = Math.max(maxX, n.x + 220);
      maxY = Math.max(maxY, n.y + 80);
    });

    const pad = 40;
    const vw = Math.max(300, maxX - minX + pad * 2);
    const vh = Math.max(180, maxY - minY + pad * 2);
    const nodeMap = new Map(nodes.map((n) => [n.id, n]));

    const edgePaths = edges
      .map((e) => {
        const f = nodeMap.get(e.from);
        const t = nodeMap.get(e.to);
        if (!f || !t) return '';
        const x1 = f.x - minX + pad + 180;
        const y1 = f.y - minY + pad + 36;
        const x2 = t.x - minX + pad;
        const y2 = t.y - minY + pad + 36;
        const dx = Math.max(30, Math.abs(x2 - x1) * 0.45);
        return `<path d="M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}" fill="none" stroke="currentColor" stroke-opacity="0.28" stroke-width="5" />`;
      })
      .join('');

    const nodeRects = nodes
      .slice(0, 18)
      .map((n) => {
        const x = n.x - minX + pad;
        const y = n.y - minY + pad;
        const fill =
          n.category === 'output'
            ? 'var(--accent)'
            : n.category === 'input'
            ? 'var(--cat-input)'
            : n.category === 'model'
            ? 'var(--cat-model)'
            : 'var(--ink-primary)';
        return `
          <rect x="${x}" y="${y}" width="180" height="72" rx="14" fill="var(--bg-surface)" stroke="var(--border-strong)" stroke-width="3" />
          <rect x="${x}" y="${y}" width="180" height="18" rx="8" fill="${fill}" fill-opacity="0.25" />
          <circle cx="${x + 22}" cy="${y + 45}" r="7" fill="${fill}" />
          <rect x="${x + 40}" y="${y + 39}" width="112" height="11" rx="5" fill="var(--ink-primary)" fill-opacity="0.35" />
        `;
      })
      .join('');

    return `
      <svg class="mini-graph-svg" viewBox="0 0 ${vw} ${vh}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        ${edgePaths}
        ${nodeRects}
      </svg>
    `;
  }

  window.WorkflowCanvas = WorkflowCanvas;
  window.renderMiniTopologySvg = renderMiniTopologySvg;
})();
