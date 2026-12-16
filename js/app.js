(function () {
  const api = window.ShowcaseAPI;
  const state = {
    profile: null,
    works: [],
    workflows: [],
    activeTab: 'all', // 'all' | 'works' | 'workflows'
    activeTag: '',
    searchQuery: '',
    theme: localStorage.getItem('showcase_theme') || 'light',
    currentWorkId: null,
    currentWorkflowId: null,
    uploadKind: 'work', // 'work' | 'workflow'
    editingId: null,
    sopBuilderSteps: [],
    stepFileObjects: new Map(),
    previewVisitorMode: false
  };

  let wfCanvas = null;

  function updateAdminState() {
    const mode = api.getMode();
    const canEdit = (mode === 'local' || mode === 'github') && !state.previewVisitorMode;
    document.body.setAttribute('data-admin', canEdit ? 'true' : 'false');

    const previewBar = document.getElementById('visitor-preview-bar');
    if (previewBar) {
      previewBar.classList.toggle('hidden', !(state.previewVisitorMode && (mode === 'local' || mode === 'github')));
    }

    const syncBtn = document.getElementById('sync-public-btn');
    if (syncBtn) {
      syncBtn.classList.toggle('hidden', !api.hasLocalServer());
    }

    const footerBtn = document.getElementById('footer-admin-btn');
    if (footerBtn) {
      if (mode === 'github') {
        footerBtn.textContent = '☁ GitHub 云端直传已启用 · 管理设置';
      } else if (mode === 'local') {
        footerBtn.textContent = '管理员设置 · GitHub 云端发布';
      } else {
        footerBtn.textContent = '管理员解锁 · GitHub 云端直传';
      }
    }
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(message, isError = false) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast${isError ? ' error' : ''}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 3400);
  }

  function applyTheme(theme) {
    state.theme = theme;
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    localStorage.setItem('showcase_theme', theme);
    const btn = document.getElementById('theme-toggle-btn');
    if (btn) {
      btn.setAttribute('aria-label', theme === 'dark' ? '切换浅色画廊主题' : '切换深色墨韵主题');
      btn.textContent = theme === 'dark' ? '☀ 浅色纸感' : '☾ 夜墨主题';
    }
  }

  function openModal(id) {
    const el = document.getElementById(id);
    if (el) {
      el.classList.add('open');
      el.setAttribute('aria-hidden', 'false');
    }
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (el) {
      el.classList.remove('open');
      el.setAttribute('aria-hidden', 'true');
    }
    if (id === 'work-preview-modal') {
      const iframe = document.getElementById('preview-iframe');
      if (iframe) iframe.src = 'about:blank';
    }
  }

  function renderProfile() {
    const p = state.profile;
    if (!p) return;

    document.getElementById('hero-name').textContent = p.name || '个人作品展';
    document.getElementById('hero-role').textContent = p.role || '';
    document.getElementById('hero-bio').textContent = p.bio || '';
    document.getElementById('hero-location').textContent = p.location || '';
    document.getElementById('hero-availability').textContent = p.availability || '';
    document.getElementById('brand-signature-text').textContent = (p.name || 'Gallery').split('·')[0].trim();

    const avatarImg = document.getElementById('hero-avatar');
    if (p.avatarUrl) {
      avatarImg.src = api.resolveUrl(p.avatarUrl);
      avatarImg.alt = `${p.name} 头像`;
    }

    const skillsWrap = document.getElementById('hero-skills');
    skillsWrap.innerHTML = (p.skills || [])
      .map((s) => `<span class="skill-chip">${escapeHtml(s)}</span>`)
      .join('');

    const linksWrap = document.getElementById('hero-links');
    linksWrap.innerHTML = (p.links || [])
      .map((l) => {
        const isExternal = /^https?:/i.test(l.url);
        return `<a class="hero-link-pill" href="${escapeHtml(l.url)}" ${
          isExternal ? 'target="_blank" rel="noopener noreferrer"' : ''
        }>${escapeHtml(l.label)} ↗</a>`;
      })
      .join('');

    document.getElementById('stat-works-count').textContent = String(state.works.length).padStart(2, '0');
    document.getElementById('stat-workflows-count').textContent = String(state.workflows.length).padStart(2, '0');
  }

  function renderTagStrip() {
    const tagSet = new Set();
    if (state.activeTab !== 'workflows') {
      state.works.forEach((w) => (w.tags || []).forEach((t) => tagSet.add(t)));
    }
    if (state.activeTab !== 'works') {
      state.workflows.forEach((wf) => (wf.tags || []).forEach((t) => tagSet.add(t)));
    }

    const strip = document.getElementById('tag-filter-strip');
    const tags = Array.from(tagSet);
    if (!tags.length) {
      strip.innerHTML = '';
      return;
    }

    strip.innerHTML = [
      `<button type="button" class="tag-filter-btn ${state.activeTag === '' ? 'active' : ''}" data-tag="">全部标签</button>`,
      ...tags.map(
        (tag) =>
          `<button type="button" class="tag-filter-btn ${
            state.activeTag === tag ? 'active' : ''
          }" data-tag="${escapeHtml(tag)}">${escapeHtml(tag)}</button>`
      )
    ].join('');

    strip.querySelectorAll('.tag-filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeTag = btn.dataset.tag || '';
        renderTagStrip();
        renderGallery();
      });
    });
  }

  function matchesFilter(item, kind) {
    if (state.activeTab === 'works' && kind !== 'work') return false;
    if (state.activeTab === 'workflows' && kind !== 'workflow') return false;
    if (state.activeTag && !(item.tags || []).includes(state.activeTag)) return false;

    const q = state.searchQuery.trim().toLowerCase();
    if (!q) return true;
    const hay = [
      item.title,
      item.subtitle,
      item.description,
      item.summary,
      item.platform,
      ...(item.tags || []),
      ...(item.techStack || [])
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();
    return hay.includes(q);
  }

  function renderGallery() {
    const grid = document.getElementById('gallery-grid');
    const items = [];

    if (state.activeTab !== 'workflows') {
      state.works.forEach((work, idx) => {
        if (matchesFilter(work, 'work')) {
          items.push({ kind: 'work', item: work, index: idx + 1 });
        }
      });
    }
    if (state.activeTab !== 'works') {
      state.workflows.forEach((wf, idx) => {
        if (matchesFilter(wf, 'workflow')) {
          items.push({ kind: 'workflow', item: wf, index: idx + 1 });
        }
      });
    }

    if (!items.length) {
      grid.innerHTML = `
        <div class="empty-state">
          <h3>暂无符合筛选条件的展示项</h3>
          <p style="margin-bottom:16px;">你可以清空搜索条件，或点击右上角上传新的作品网页与工作流。</p>
          <button type="button" class="btn btn-primary" id="empty-reset-btn">显示全部展示</button>
        </div>
      `;
      document.getElementById('empty-reset-btn')?.addEventListener('click', () => {
        state.activeTab = 'all';
        state.activeTag = '';
        state.searchQuery = '';
        document.getElementById('gallery-search-input').value = '';
        updateFilterTabButtons();
        renderTagStrip();
        renderGallery();
      });
      return;
    }

    grid.innerHTML = items
      .map(({ kind, item, index }) => {
        if (kind === 'work') {
          const linkedWf = state.workflows.find((w) => w.id === item.linkedWorkflowId);
          const sourceLabel = item.sourceType === 'url' ? '外部网址' : `HTML/ZIP · ${item.fileCount || 1} 文件`;
          const resolvedCover = api.resolveUrl(item.coverUrl);
          const resolvedEntry = api.resolveUrl(item.entryUrl);
          const coverHtml = resolvedCover
            ? `<img src="${escapeHtml(resolvedCover)}" alt="${escapeHtml(item.title)}" loading="lazy" />`
            : `<div class="card-fallback-cover">
                 <span class="card-fallback-label">Interactive Web Specimen</span>
                 <span class="card-fallback-title">${escapeHtml(item.title)}</span>
               </div>`;

          return `
            <article class="showcase-card" data-kind="work" data-id="${escapeHtml(item.id)}">
              <div class="card-media" data-action="preview-work" data-id="${escapeHtml(item.id)}">
                ${coverHtml}
                <div class="card-media-badges">
                  <span class="index-badge">WORK ${String(index).padStart(2, '0')}</span>
                  <span class="kind-badge">${escapeHtml(sourceLabel)}</span>
                </div>
              </div>
              <div class="card-body">
                <div class="card-title-row">
                  <h2 class="card-title" data-action="preview-work" data-id="${escapeHtml(item.id)}">${escapeHtml(item.title)}</h2>
                </div>
                ${item.subtitle ? `<div class="card-subtitle">${escapeHtml(item.subtitle)}</div>` : ''}
                <p class="card-desc">${escapeHtml(item.description || '点击沉浸预览即可直接在当前画廊中交互运行该网页作品。')}</p>
                <div class="card-tags">
                  ${(item.tags || []).map((t) => `<span class="card-tag">${escapeHtml(t)}</span>`).join('')}
                  ${(item.techStack || []).slice(0, 2).map((t) => `<span class="card-tag">${escapeHtml(t)}</span>`).join('')}
                </div>
                ${
                  linkedWf
                    ? `<button type="button" class="card-linked-pill" data-action="open-workflow" data-id="${escapeHtml(linkedWf.id)}">
                         关联工作流：${escapeHtml(linkedWf.title)} →
                       </button>`
                    : ''
                }
                <div class="card-footer">
                  <div class="card-actions-primary">
                    <button type="button" class="btn btn-primary btn-sm" data-action="preview-work" data-id="${escapeHtml(item.id)}">沉浸预览</button>
                    <a class="btn btn-sm" href="${escapeHtml(resolvedEntry)}" target="_blank" rel="noopener noreferrer">独立运行 ↗</a>
                  </div>
                  <div class="card-actions-secondary admin-only">
                    <button type="button" class="btn btn-ghost btn-sm" data-action="edit-work" data-id="${escapeHtml(item.id)}">编辑</button>
                    <button type="button" class="btn btn-ghost btn-sm btn-danger" data-action="delete-work" data-id="${escapeHtml(item.id)}">删除</button>
                  </div>
                </div>
              </div>
            </article>
          `;
        } else {
          const linkedWork = state.works.find((w) => w.id === item.linkedWorkId);
          const miniSvg = window.renderMiniTopologySvg(item.graph);
          const nodeBadge = `${item.platform || 'Workflow'} · ${item.nodeCount || 0} 节点`;
          const stepCount = (item.steps || []).length;
          const resolvedCover = api.resolveUrl(item.coverUrl);

          return `
            <article class="showcase-card" data-kind="workflow" data-id="${escapeHtml(item.id)}">
              <div class="card-media" data-action="open-workflow" data-id="${escapeHtml(item.id)}">
                <div class="mini-graph-preview">
                  ${resolvedCover ? `<img class="mini-bg" src="${escapeHtml(resolvedCover)}" alt="" loading="lazy" />` : ''}
                  ${miniSvg}
                </div>
                <div class="card-media-badges">
                  <span class="index-badge">FLOW ${String(index).padStart(2, '0')}</span>
                  <span class="kind-badge kind-badge-accent">${escapeHtml(nodeBadge)}</span>
                </div>
              </div>
              <div class="card-body">
                <div class="card-title-row">
                  <h2 class="card-title" data-action="open-workflow" data-id="${escapeHtml(item.id)}">${escapeHtml(item.title)}</h2>
                </div>
                <div class="card-subtitle">${item.fileName ? escapeHtml(item.fileName) : '图文步骤工作流'} · ${stepCount} 个图文步骤</div>
                <p class="card-desc">${escapeHtml(item.summary || '支持节点拓扑图交互检查、参数复制及原始工作流文件一键下载。')}</p>
                <div class="card-tags">
                  ${(item.tags || []).map((t) => `<span class="card-tag">${escapeHtml(t)}</span>`).join('')}
                </div>
                ${
                  linkedWork
                    ? `<button type="button" class="card-linked-pill" data-action="preview-work" data-id="${escapeHtml(linkedWork.id)}">
                         关联作品页：${escapeHtml(linkedWork.title)} →
                       </button>`
                    : ''
                }
                <div class="card-footer">
                  <div class="card-actions-primary">
                    <button type="button" class="btn btn-accent btn-sm" data-action="open-workflow" data-id="${escapeHtml(item.id)}">拓扑与流程</button>
                    <button type="button" class="btn btn-sm" data-action="download-workflow" data-id="${escapeHtml(item.id)}">下载文件</button>
                  </div>
                  <div class="card-actions-secondary admin-only">
                    <button type="button" class="btn btn-ghost btn-sm" data-action="edit-workflow" data-id="${escapeHtml(item.id)}">编辑</button>
                    <button type="button" class="btn btn-ghost btn-sm btn-danger" data-action="delete-workflow" data-id="${escapeHtml(item.id)}">删除</button>
                  </div>
                </div>
              </div>
            </article>
          `;
        }
      })
      .join('');

    grid.querySelectorAll('[data-action]').forEach((el) => {
      el.addEventListener('click', (e) => {
        const action = el.dataset.action;
        const id = el.dataset.id;
        if (!action || !id) return;
        e.stopPropagation();
        handleCardAction(action, id);
      });
    });
  }

  async function handleCardAction(action, id) {
    if (action === 'preview-work') {
      openWorkPreview(id);
    } else if (action === 'open-workflow') {
      openWorkflowDetail(id);
    } else if (action === 'download-workflow') {
      const wf = state.workflows.find((w) => w.id === id);
      if (wf) {
        try {
          await api.downloadWorkflow(wf);
          showToast('已开始下载工作流文件');
        } catch (err) {
          showToast(err.message, true);
        }
      }
    } else if (action === 'edit-work') {
      openEditModal('work', id);
    } else if (action === 'edit-workflow') {
      openEditModal('workflow', id);
    } else if (action === 'delete-work') {
      if (!confirm('确定要删除这个作品网页吗？已上传的网页文件将被一并清理。')) return;
      try {
        await api.deleteWork(id, (msg) => showToast(msg));
        showToast(
          api.getMode() === 'github'
            ? '已同步删除至 GitHub 仓库'
            : '已实时删除，正在自动同步至公网简历链接...'
        );
        await reloadState();
      } catch (err) {
        showToast(err.message, true);
      }
    } else if (action === 'delete-workflow') {
      if (!confirm('确定要删除这条工作流吗？')) return;
      try {
        await api.deleteWorkflow(id, (msg) => showToast(msg));
        showToast(
          api.getMode() === 'github'
            ? '已同步删除至 GitHub 仓库'
            : '已实时删除，正在自动同步至公网简历链接...'
        );
        await reloadState();
      } catch (err) {
        showToast(err.message, true);
      }
    }
  }

  function openWorkPreview(workId) {
    const work = state.works.find((w) => w.id === workId);
    if (!work) return;
    state.currentWorkId = workId;

    document.getElementById('preview-modal-title').textContent = work.title;
    document.getElementById('preview-modal-subtitle').textContent =
      work.subtitle || (work.sourceType === 'url' ? work.externalUrl : `本地托管 · ${work.fileCount || 1} 个文件`);

    const frameWrap = document.getElementById('preview-iframe-frame');
    frameWrap.className = 'preview-iframe-frame';
    setActiveViewportButton('desktop');

    const iframe = document.getElementById('preview-iframe');
    iframe.src = api.resolveUrl(work.entryUrl);

    const extLink = document.getElementById('preview-open-external');
    extLink.href = api.resolveUrl(work.entryUrl);

    const notesDrawer = document.getElementById('preview-notes-drawer');
    const linkedWf = state.workflows.find((wf) => wf.id === work.linkedWorkflowId);
    const sizeKb = work.totalBytes ? `${(work.totalBytes / 1024).toFixed(1)} KB` : '在线链接';

    notesDrawer.innerHTML = `
      <div>
        <div class="notes-label">作品说明</div>
        <p style="font-size:0.88rem;color:var(--ink-secondary);line-height:1.7;">${escapeHtml(work.description || '暂无详细说明')}</p>
      </div>
      <div>
        <div class="notes-label">技术栈与规格</div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
          ${(work.techStack || []).map((t) => `<span class="card-tag">${escapeHtml(t)}</span>`).join('')}
        </div>
        <div class="field-hint">${work.sourceType === 'url' ? '外链嵌入预览' : `包体积约 ${sizeKb} · ${work.fileCount || 1} 个静态文件`}</div>
      </div>
      <div>
        <div class="notes-label">标签</div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;">
          ${(work.tags || []).map((t) => `<span class="card-tag">${escapeHtml(t)}</span>`).join('')}
        </div>
      </div>
      ${
        linkedWf
          ? `<div style="padding-top:12px;border-top:1px solid var(--border-hairline);">
               <div class="notes-label">配套工作流</div>
               <button type="button" class="btn btn-accent btn-sm" id="jump-linked-workflow-btn" style="width:100%;">
                 查看「${escapeHtml(linkedWf.title)}」→
               </button>
             </div>`
          : ''
      }
    `;

    document.getElementById('jump-linked-workflow-btn')?.addEventListener('click', () => {
      closeModal('work-preview-modal');
      openWorkflowDetail(linkedWf.id);
    });

    openModal('work-preview-modal');
  }

  function setActiveViewportButton(mode) {
    ['desktop', 'tablet', 'mobile'].forEach((m) => {
      const btn = document.getElementById(`preview-viewport-${m}`);
      if (btn) btn.classList.toggle('active', m === mode);
    });
  }

  async function openWorkflowDetail(wfId) {
    const wf = state.workflows.find((w) => w.id === wfId);
    if (!wf) return;
    state.currentWorkflowId = wfId;

    document.getElementById('wf-modal-title').textContent = wf.title;
    document.getElementById('wf-modal-subtitle').textContent = `${wf.platform || 'Workflow'} · ${wf.nodeCount || 0} 节点 / ${
      wf.edgeCount || 0
    } 连线 · ${(wf.steps || []).length} 个图文步骤`;

    const downloadLink = document.getElementById('wf-download-btn');
    downloadLink.href = wf.storedFile ? api.resolveUrl(`/uploads/workflows/${wf.storedFile}`) : '#';
    downloadLink.onclick = async (e) => {
      e.preventDefault();
      try {
        await api.downloadWorkflow(wf);
        showToast('已开始下载工作流文件');
      } catch (err) {
        showToast(err.message, true);
      }
    };

    // Render SOP timeline
    const sopWrap = document.getElementById('wf-sop-timeline');
    const steps = wf.steps || [];
    if (!steps.length) {
      sopWrap.innerHTML = `
        <div class="empty-state">
          <h3>暂无图文步骤记录</h3>
          <p>你可以点击卡片上的「编辑」为该工作流补充流程截图、Prompt 或复盘说明。</p>
        </div>
      `;
    } else {
      sopWrap.innerHTML = steps
        .map(
          (step, idx) => `
          <article class="sop-step-card">
            <div class="sop-step-phase">${escapeHtml(step.phase || `步骤 ${String(idx + 1).padStart(2, '0')}`)}</div>
            <h3 class="sop-step-title">${escapeHtml(step.title)}</h3>
            ${step.description ? `<p class="sop-step-desc">${escapeHtml(step.description)}</p>` : ''}
            ${step.imageUrl ? `<img class="sop-step-image" src="${escapeHtml(api.resolveUrl(step.imageUrl))}" alt="${escapeHtml(step.title)}" />` : ''}
            ${
              step.prompt
                ? `<div class="sop-prompt-box">
                     <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                       <span style="font-size:0.7rem;opacity:0.65;">PROMPT / CONFIG SNIPPET</span>
                       <button type="button" class="btn btn-sm copy-sop-prompt-btn" data-step-idx="${idx}" style="padding:2px 8px;font-size:0.7rem;background:rgba(255,255,255,0.12);color:#fff;border:none;">复制片段</button>
                     </div>
                     <div>${escapeHtml(step.prompt)}</div>
                   </div>`
                : ''
            }
          </article>
        `
        )
        .join('');

      sopWrap.querySelectorAll('.copy-sop-prompt-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const step = steps[Number(btn.dataset.stepIdx)];
          if (step && step.prompt) {
            navigator.clipboard?.writeText(step.prompt);
            showToast('已复制步骤 Prompt / 片段');
          }
        });
      });
    }

    // Default to Graph tab if graph has nodes, otherwise SOP tab
    const hasNodes = wf.graph && Array.isArray(wf.graph.nodes) && wf.graph.nodes.length > 0;
    switchWorkflowTab(hasNodes ? 'graph' : 'sop');

    openModal('workflow-detail-modal');

    if (!wfCanvas) {
      wfCanvas = new window.WorkflowCanvas(
        document.getElementById('wf-canvas-container'),
        document.getElementById('wf-inspector'),
        (msg) => showToast(msg)
      );
    }
    requestAnimationFrame(() => {
      wfCanvas.render(wf.graph || { nodes: [], edges: [] });
    });

    // Fetch raw source asynchronously
    const rawPre = document.getElementById('wf-raw-code');
    const rawFilename = document.getElementById('wf-raw-filename');
    rawPre.textContent = '加载中...';
    try {
      const raw = await api.getWorkflowRaw(wf);
      rawFilename.textContent = raw.filename || 'workflow.json';
      rawPre.textContent = raw.content || '';
    } catch (err) {
      rawPre.textContent = `无法读取源码: ${err.message}`;
    }
  }

  function switchWorkflowTab(tabName) {
    ['graph', 'sop', 'raw'].forEach((t) => {
      document.getElementById(`wf-tab-${t}`)?.classList.toggle('active', t === tabName);
      document.getElementById(`wf-pane-${t}`)?.classList.toggle('active', t === tabName);
    });
    if (tabName === 'graph' && wfCanvas) {
      requestAnimationFrame(() => wfCanvas.fitToView());
    }
  }

  function populateLinkDropdowns() {
    const wfSelect = document.getElementById('work-linked-wf');
    wfSelect.innerHTML = [
      '<option value="">暂不关联工作流</option>',
      ...state.workflows.map((wf) => `<option value="${escapeHtml(wf.id)}">${escapeHtml(wf.title)}</option>`)
    ].join('');

    const workSelect = document.getElementById('wf-linked-work');
    workSelect.innerHTML = [
      '<option value="">暂不关联作品网页</option>',
      ...state.works.map((w) => `<option value="${escapeHtml(w.id)}">${escapeHtml(w.title)}</option>`)
    ].join('');
  }

  function switchUploadKind(kind) {
    state.uploadKind = kind;
    document.getElementById('upload-kind-work').classList.toggle('active', kind === 'work');
    document.getElementById('upload-kind-workflow').classList.toggle('active', kind === 'workflow');
    document.getElementById('work-form').classList.toggle('hidden', kind !== 'work');
    document.getElementById('workflow-form').classList.toggle('hidden', kind !== 'workflow');
  }

  function setWorkSourceType(sourceType) {
    document.getElementById('work-source-type').value = sourceType;
    document.getElementById('work-bundle-section').classList.toggle('hidden', sourceType !== 'upload');
    document.getElementById('work-url-section').classList.toggle('hidden', sourceType !== 'url');
  }

  function renderSopBuilder() {
    const list = document.getElementById('sop-builder-list');
    if (!state.sopBuilderSteps.length) {
      list.innerHTML = '<p class="field-hint">尚未添加图文步骤。可点击下方按钮逐条记录创作阶段、截图与 Prompt。</p>';
      return;
    }

    list.innerHTML = state.sopBuilderSteps
      .map(
        (step, idx) => `
        <div class="sop-builder-item" data-step-idx="${idx}">
          <div class="sop-builder-head">
            <span class="sop-builder-index">步骤 ${String(idx + 1).padStart(2, '0')}</span>
            <div style="display:flex;gap:6px;">
              <button type="button" class="btn btn-ghost btn-sm" data-step-op="up" data-idx="${idx}">上移</button>
              <button type="button" class="btn btn-ghost btn-sm" data-step-op="down" data-idx="${idx}">下移</button>
              <button type="button" class="btn btn-ghost btn-sm btn-danger" data-step-op="remove" data-idx="${idx}">移除</button>
            </div>
          </div>
          <div class="form-row-2">
            <input type="text" class="input sop-field-phase" data-idx="${idx}" placeholder="阶段标签（如：阶段 01 · 数据准备）" value="${escapeHtml(step.phase || '')}" />
            <input type="text" class="input sop-field-title" data-idx="${idx}" placeholder="步骤标题" value="${escapeHtml(step.title || '')}" />
          </div>
          <textarea class="textarea sop-field-desc" data-idx="${idx}" placeholder="详细操作说明或设计思路..." style="min-height:64px;">${escapeHtml(step.description || '')}</textarea>
          <textarea class="textarea sop-field-prompt" data-idx="${idx}" placeholder="可选：关键 Prompt / 命令 / 参数片段" style="min-height:54px;font-family:var(--font-mono);font-size:0.8rem;">${escapeHtml(step.prompt || '')}</textarea>
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
            <label class="btn btn-sm" style="position:relative;overflow:hidden;">
              ${step.imageUrl || state.stepFileObjects.has(idx) ? '更换步骤配图' : '+ 上传步骤配图'}
              <input type="file" accept="image/*" class="sop-step-file-input" data-idx="${idx}" style="position:absolute;inset:0;opacity:0;cursor:pointer;" />
            </label>
            <span class="field-hint">${
              state.stepFileObjects.has(idx)
                ? `已选择: ${escapeHtml(state.stepFileObjects.get(idx).name)}`
                : step.imageUrl
                ? '已附带步骤配图'
                : '可选 PNG/JPG 截图'
            }</span>
          </div>
        </div>
      `
      )
      .join('');

    list.querySelectorAll('.sop-field-phase').forEach((el) => {
      el.addEventListener('input', () => {
        state.sopBuilderSteps[Number(el.dataset.idx)].phase = el.value;
      });
    });
    list.querySelectorAll('.sop-field-title').forEach((el) => {
      el.addEventListener('input', () => {
        state.sopBuilderSteps[Number(el.dataset.idx)].title = el.value;
      });
    });
    list.querySelectorAll('.sop-field-desc').forEach((el) => {
      el.addEventListener('input', () => {
        state.sopBuilderSteps[Number(el.dataset.idx)].description = el.value;
      });
    });
    list.querySelectorAll('.sop-field-prompt').forEach((el) => {
      el.addEventListener('input', () => {
        state.sopBuilderSteps[Number(el.dataset.idx)].prompt = el.value;
      });
    });
    list.querySelectorAll('.sop-step-file-input').forEach((input) => {
      input.addEventListener('change', () => {
        const file = input.files?.[0];
        if (file) {
          state.stepFileObjects.set(Number(input.dataset.idx), file);
          renderSopBuilder();
        }
      });
    });
    list.querySelectorAll('[data-step-op]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const op = btn.dataset.stepOp;
        const idx = Number(btn.dataset.idx);
        if (op === 'remove') {
          state.sopBuilderSteps.splice(idx, 1);
          state.stepFileObjects.delete(idx);
          // Reindex stepFileObjects
          const nextMap = new Map();
          state.stepFileObjects.forEach((f, k) => {
            if (k > idx) nextMap.set(k - 1, f);
            else if (k < idx) nextMap.set(k, f);
          });
          state.stepFileObjects = nextMap;
        } else if (op === 'up' && idx > 0) {
          const tmp = state.sopBuilderSteps[idx - 1];
          state.sopBuilderSteps[idx - 1] = state.sopBuilderSteps[idx];
          state.sopBuilderSteps[idx] = tmp;
        } else if (op === 'down' && idx < state.sopBuilderSteps.length - 1) {
          const tmp = state.sopBuilderSteps[idx + 1];
          state.sopBuilderSteps[idx + 1] = state.sopBuilderSteps[idx];
          state.sopBuilderSteps[idx] = tmp;
        }
        renderSopBuilder();
      });
    });
  }

  function resetUploadForms() {
    state.editingId = null;
    document.getElementById('upload-modal-title').textContent = '上传新展示内容';
    document.getElementById('upload-kind-tabs').classList.remove('hidden');

    document.getElementById('work-form').reset();
    document.getElementById('work-bundle-status').textContent = '支持 .html 单文件或包含 HTML/CSS/JS/素材的 .zip 压缩包';
    document.getElementById('work-cover-preview').classList.add('hidden');
    setWorkSourceType('upload');

    document.getElementById('workflow-form').reset();
    document.getElementById('wf-file-status').textContent = '支持 ComfyUI (.json)、n8n (.json)、Dify DSL (.yml/.yaml) 或结构化流程文件';
    document.getElementById('wf-parse-feedback').classList.add('hidden');
    document.getElementById('wf-cover-preview').classList.add('hidden');

    state.sopBuilderSteps = [
      { id: 'step-1', phase: '阶段 01', title: '', description: '', prompt: '', imageUrl: '' }
    ];
    state.stepFileObjects.clear();
    renderSopBuilder();
    populateLinkDropdowns();
  }

  function openCreateModal() {
    resetUploadForms();
    switchUploadKind('work');
    openModal('upload-modal');
  }

  function openEditModal(kind, id) {
    resetUploadForms();
    state.editingId = id;
    document.getElementById('upload-kind-tabs').classList.add('hidden');
    switchUploadKind(kind);

    if (kind === 'work') {
      const work = state.works.find((w) => w.id === id);
      if (!work) return;
      document.getElementById('upload-modal-title').textContent = `编辑作品：${work.title}`;
      document.getElementById('work-title').value = work.title || '';
      document.getElementById('work-subtitle').value = work.subtitle || '';
      document.getElementById('work-desc').value = work.description || '';
      document.getElementById('work-tags').value = (work.tags || []).join(', ');
      document.getElementById('work-tech').value = (work.techStack || []).join(', ');
      document.getElementById('work-linked-wf').value = work.linkedWorkflowId || '';
      setWorkSourceType(work.sourceType || 'upload');
      if (work.sourceType === 'url') {
        document.getElementById('work-external-url').value = work.externalUrl || '';
      } else {
        document.getElementById('work-bundle-status').textContent = `当前已托管 ${work.fileCount || 1} 个文件（不重新选择则保留原网页包）`;
      }
      if (work.coverUrl) {
        const img = document.getElementById('work-cover-preview');
        img.src = api.resolveUrl(work.coverUrl);
        img.classList.remove('hidden');
      }
    } else {
      const wf = state.workflows.find((w) => w.id === id);
      if (!wf) return;
      document.getElementById('upload-modal-title').textContent = `编辑工作流：${wf.title}`;
      document.getElementById('wf-title').value = wf.title || '';
      document.getElementById('wf-platform').value = wf.platform || '';
      document.getElementById('wf-summary').value = wf.summary || '';
      document.getElementById('wf-tags').value = (wf.tags || []).join(', ');
      document.getElementById('wf-linked-work').value = wf.linkedWorkId || '';
      if (wf.fileName) {
        document.getElementById('wf-file-status').textContent = `当前已绑定文件：${wf.fileName}（${wf.nodeCount || 0} 节点，不重新上传则保留）`;
      }
      if (wf.coverUrl) {
        const img = document.getElementById('wf-cover-preview');
        img.src = api.resolveUrl(wf.coverUrl);
        img.classList.remove('hidden');
      }
      state.sopBuilderSteps = JSON.parse(JSON.stringify(wf.steps || []));
      state.stepFileObjects.clear();
      renderSopBuilder();
    }

    openModal('upload-modal');
  }

  function openProfileModal() {
    const p = state.profile;
    if (!p) return;
    document.getElementById('profile-name').value = p.name || '';
    document.getElementById('profile-role').value = p.role || '';
    document.getElementById('profile-bio').value = p.bio || '';
    document.getElementById('profile-location').value = p.location || '';
    document.getElementById('profile-availability').value = p.availability || '';
    document.getElementById('profile-skills').value = (p.skills || []).join(', ');
    document.getElementById('profile-links').value = (p.links || [])
      .map((l) => `${l.label} | ${l.url}`)
      .join('\n');
    const preview = document.getElementById('profile-avatar-preview');
    if (p.avatarUrl) {
      preview.src = api.resolveUrl(p.avatarUrl);
      preview.classList.remove('hidden');
    } else {
      preview.classList.add('hidden');
    }
    openModal('profile-modal');
  }

  function updateFilterTabButtons() {
    document.getElementById('filter-tab-all').classList.toggle('active', state.activeTab === 'all');
    document.getElementById('filter-tab-works').classList.toggle('active', state.activeTab === 'works');
    document.getElementById('filter-tab-workflows').classList.toggle('active', state.activeTab === 'workflows');
  }

  function setupDropzoneHighlight(dropzoneEl, onFile) {
    ['dragenter', 'dragover'].forEach((ev) => {
      dropzoneEl.addEventListener(ev, (e) => {
        e.preventDefault();
        dropzoneEl.classList.add('drag-over');
      });
    });
    ['dragleave', 'drop'].forEach((ev) => {
      dropzoneEl.addEventListener(ev, (e) => {
        e.preventDefault();
        dropzoneEl.classList.remove('drag-over');
      });
    });
    dropzoneEl.addEventListener('drop', (e) => {
      const file = e.dataTransfer?.files?.[0];
      if (file && onFile) onFile(file);
    });
  }

  async function reloadState() {
    const data = await api.getState();
    state.profile = data.profile;
    state.works = data.works || [];
    state.workflows = data.workflows || [];
    renderProfile();
    renderTagStrip();
    renderGallery();
  }

  function bindEvents() {
    applyTheme(state.theme);

    document.getElementById('theme-toggle-btn').addEventListener('click', () => {
      applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    });

    document.getElementById('open-upload-modal-btn').addEventListener('click', openCreateModal);
    document.getElementById('edit-profile-btn').addEventListener('click', openProfileModal);

    // Filter tabs
    document.getElementById('filter-tab-all').addEventListener('click', () => {
      state.activeTab = 'all';
      state.activeTag = '';
      updateFilterTabButtons();
      renderTagStrip();
      renderGallery();
    });
    document.getElementById('filter-tab-works').addEventListener('click', () => {
      state.activeTab = 'works';
      state.activeTag = '';
      updateFilterTabButtons();
      renderTagStrip();
      renderGallery();
    });
    document.getElementById('filter-tab-workflows').addEventListener('click', () => {
      state.activeTab = 'workflows';
      state.activeTag = '';
      updateFilterTabButtons();
      renderTagStrip();
      renderGallery();
    });

    document.getElementById('gallery-search-input').addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderGallery();
    });

    // Modal close buttons & backdrop click
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
    });
    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeModal(backdrop.id);
      });
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop.open').forEach((m) => closeModal(m.id));
      }
    });

    // Work preview controls
    document.getElementById('preview-viewport-desktop').addEventListener('click', () => {
      document.getElementById('preview-iframe-frame').className = 'preview-iframe-frame';
      setActiveViewportButton('desktop');
    });
    document.getElementById('preview-viewport-tablet').addEventListener('click', () => {
      document.getElementById('preview-iframe-frame').className = 'preview-iframe-frame viewport-tablet';
      setActiveViewportButton('tablet');
    });
    document.getElementById('preview-viewport-mobile').addEventListener('click', () => {
      document.getElementById('preview-iframe-frame').className = 'preview-iframe-frame viewport-mobile';
      setActiveViewportButton('mobile');
    });
    document.getElementById('preview-reload-btn').addEventListener('click', () => {
      const iframe = document.getElementById('preview-iframe');
      if (iframe && iframe.src) iframe.src = iframe.src;
    });
    document.getElementById('preview-toggle-notes-btn').addEventListener('click', () => {
      document.getElementById('preview-notes-drawer').classList.toggle('collapsed');
    });

    // Workflow modal tabs & canvas zoom
    document.getElementById('wf-tab-graph').addEventListener('click', () => switchWorkflowTab('graph'));
    document.getElementById('wf-tab-sop').addEventListener('click', () => switchWorkflowTab('sop'));
    document.getElementById('wf-tab-raw').addEventListener('click', () => switchWorkflowTab('raw'));
    document.getElementById('canvas-zoom-in-btn').addEventListener('click', () => wfCanvas?.zoomBy(0.18));
    document.getElementById('canvas-zoom-out-btn').addEventListener('click', () => wfCanvas?.zoomBy(-0.18));
    document.getElementById('canvas-fit-btn').addEventListener('click', () => wfCanvas?.fitToView());
    document.getElementById('wf-copy-raw-btn').addEventListener('click', () => {
      const text = document.getElementById('wf-raw-code').textContent || '';
      navigator.clipboard?.writeText(text);
      showToast('已复制全部工作流源码');
    });

    // Upload modal controls
    document.getElementById('upload-kind-work').addEventListener('click', () => switchUploadKind('work'));
    document.getElementById('upload-kind-workflow').addEventListener('click', () => switchUploadKind('workflow'));
    document.getElementById('work-source-type').addEventListener('change', (e) => setWorkSourceType(e.target.value));

    const bundleInput = document.getElementById('work-bundle-input');
    bundleInput.addEventListener('change', () => {
      const f = bundleInput.files?.[0];
      if (f) {
        document.getElementById('work-bundle-status').textContent = `已选择文件：${f.name} (${(f.size / 1024).toFixed(1)} KB)`;
        if (!document.getElementById('work-title').value.trim()) {
          document.getElementById('work-title').value = f.name.replace(/\.(html|htm|zip)$/i, '');
        }
      }
    });
    setupDropzoneHighlight(document.getElementById('work-bundle-dropzone'), (file) => {
      const dt = new DataTransfer();
      dt.items.add(file);
      bundleInput.files = dt.files;
      bundleInput.dispatchEvent(new Event('change'));
    });

    const workCoverInput = document.getElementById('work-cover-input');
    workCoverInput.addEventListener('change', () => {
      const f = workCoverInput.files?.[0];
      if (f) {
        const img = document.getElementById('work-cover-preview');
        img.src = URL.createObjectURL(f);
        img.classList.remove('hidden');
      }
    });

    const wfCoverInput = document.getElementById('wf-cover-input');
    wfCoverInput.addEventListener('change', () => {
      const f = wfCoverInput.files?.[0];
      if (f) {
        const img = document.getElementById('wf-cover-preview');
        img.src = URL.createObjectURL(f);
        img.classList.remove('hidden');
      }
    });

    // Live workflow file parse pre-check
    const wfFileInput = document.getElementById('wf-file-input');
    wfFileInput.addEventListener('change', async () => {
      const file = wfFileInput.files?.[0];
      const banner = document.getElementById('wf-parse-feedback');
      if (!file) return;
      document.getElementById('wf-file-status').textContent = `已选择：${file.name} (${(file.size / 1024).toFixed(1)} KB)`;
      banner.classList.remove('hidden', 'error');
      banner.textContent = '正在解析工作流拓扑结构...';
      try {
        const parsed = await api.parseWorkflowFile(file);
        const engineLabel = parsed.graph?.metadata?.engine || parsed.format.toUpperCase();
        banner.textContent = `识别成功：${engineLabel} · 共解析 ${parsed.nodeCount} 个节点 / ${parsed.edgeCount} 条连线`;
        if (!document.getElementById('wf-title').value.trim()) {
          document.getElementById('wf-title').value = file.name.replace(/\.(json|ya?ml|md)$/i, '');
        }
        if (!document.getElementById('wf-platform').value.trim()) {
          const map = { comfyui: 'ComfyUI', 'comfyui-api': 'ComfyUI', n8n: 'n8n', dify: 'Dify' };
          document.getElementById('wf-platform').value = map[parsed.format] || parsed.format.toUpperCase();
        }
      } catch (err) {
        banner.classList.add('error');
        banner.textContent = `解析提示：${err.message}`;
      }
    });
    setupDropzoneHighlight(document.getElementById('wf-file-dropzone'), (file) => {
      const dt = new DataTransfer();
      dt.items.add(file);
      wfFileInput.files = dt.files;
      wfFileInput.dispatchEvent(new Event('change'));
    });

    document.getElementById('add-sop-step-btn').addEventListener('click', () => {
      const nextNum = state.sopBuilderSteps.length + 1;
      state.sopBuilderSteps.push({
        id: `step-${Date.now()}`,
        phase: `阶段 ${String(nextNum).padStart(2, '0')}`,
        title: '',
        description: '',
        prompt: '',
        imageUrl: ''
      });
      renderSopBuilder();
    });

    // Submit Work Form
    document.getElementById('work-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = document.getElementById('submit-work-btn');
      const origLabel = submitBtn.textContent;
      submitBtn.disabled = true;
      const onProgress = (msg) => {
        submitBtn.textContent = msg;
      };
      try {
        const fd = new FormData();
        fd.append('title', document.getElementById('work-title').value.trim());
        fd.append('subtitle', document.getElementById('work-subtitle').value.trim());
        fd.append('description', document.getElementById('work-desc').value.trim());
        fd.append('tags', document.getElementById('work-tags').value.trim());
        fd.append('techStack', document.getElementById('work-tech').value.trim());
        fd.append('linkedWorkflowId', document.getElementById('work-linked-wf').value);
        const sourceType = document.getElementById('work-source-type').value;
        fd.append('sourceType', sourceType);
        if (sourceType === 'url') {
          fd.append('externalUrl', document.getElementById('work-external-url').value.trim());
        } else if (bundleInput.files?.[0]) {
          fd.append('bundle', bundleInput.files[0]);
        }
        if (workCoverInput.files?.[0]) {
          fd.append('cover', workCoverInput.files[0]);
        }

        if (state.editingId) {
          await api.updateWork(state.editingId, fd, onProgress);
          showToast(
            api.getMode() === 'github'
              ? '已同步更新至 GitHub（Pages 约 30 秒后生效）'
              : '已实时更新，正在自动同步至公网简历链接...'
          );
        } else {
          await api.createWork(fd, onProgress);
          showToast(
            api.getMode() === 'github'
              ? '已上传至 GitHub 仓库（Pages 约 30 秒后生效）'
              : '已实时发布，正在自动同步至公网简历链接...'
          );
        }
        closeModal('upload-modal');
        await reloadState();
      } catch (err) {
        showToast(err.message, true);
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = origLabel;
      }
    });

    // Submit Workflow Form
    document.getElementById('workflow-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = document.getElementById('submit-wf-btn');
      const origLabel = submitBtn.textContent;
      submitBtn.disabled = true;
      const onProgress = (msg) => {
        submitBtn.textContent = msg;
      };
      try {
        const fd = new FormData();
        fd.append('title', document.getElementById('wf-title').value.trim());
        fd.append('platform', document.getElementById('wf-platform').value.trim());
        fd.append('summary', document.getElementById('wf-summary').value.trim());
        fd.append('tags', document.getElementById('wf-tags').value.trim());
        fd.append('linkedWorkId', document.getElementById('wf-linked-work').value);

        if (wfFileInput.files?.[0]) {
          fd.append('workflowFile', wfFileInput.files[0]);
        }
        if (wfCoverInput.files?.[0]) {
          fd.append('cover', wfCoverInput.files[0]);
        }

        const cleanSteps = state.sopBuilderSteps.map((s) => ({
          id: s.id,
          phase: s.phase,
          title: s.title,
          description: s.description,
          prompt: s.prompt,
          imageUrl: s.imageUrl || ''
        }));
        fd.append('steps', JSON.stringify(cleanSteps));

        state.stepFileObjects.forEach((file, idx) => {
          fd.append('stepImages', file);
          fd.append('stepImageIndices', String(idx));
        });

        if (state.editingId) {
          await api.updateWorkflow(state.editingId, fd, onProgress);
          showToast(
            api.getMode() === 'github'
              ? '已同步更新至 GitHub（Pages 约 30 秒后生效）'
              : '已实时更新，正在自动同步至公网简历链接...'
          );
        } else {
          await api.createWorkflow(fd, onProgress);
          showToast(
            api.getMode() === 'github'
              ? '已上传至 GitHub 仓库（Pages 约 30 秒后生效）'
              : '已实时发布，正在自动同步至公网简历链接...'
          );
        }
        closeModal('upload-modal');
        await reloadState();
      } catch (err) {
        showToast(err.message, true);
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = origLabel;
      }
    });

    // Profile Avatar preview & Form submit
    const profileAvatarInput = document.getElementById('profile-avatar-input');
    profileAvatarInput.addEventListener('change', () => {
      const f = profileAvatarInput.files?.[0];
      if (f) {
        const img = document.getElementById('profile-avatar-preview');
        img.src = URL.createObjectURL(f);
        img.classList.remove('hidden');
      }
    });

    document.getElementById('profile-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const saveBtn = document.getElementById('save-profile-btn');
      const origLabel = saveBtn.textContent;
      saveBtn.disabled = true;
      try {
        const fd = new FormData();
        fd.append('name', document.getElementById('profile-name').value.trim());
        fd.append('role', document.getElementById('profile-role').value.trim());
        fd.append('bio', document.getElementById('profile-bio').value.trim());
        fd.append('location', document.getElementById('profile-location').value.trim());
        fd.append('availability', document.getElementById('profile-availability').value.trim());
        fd.append('skills', document.getElementById('profile-skills').value.trim());

        const linkLines = document.getElementById('profile-links').value
          .split('\n')
          .map((line) => line.trim())
          .filter(Boolean)
          .map((line) => {
            const parts = line.split('|');
            if (parts.length >= 2) {
              return { label: parts[0].trim(), url: parts.slice(1).join('|').trim() };
            }
            return { label: line, url: line };
          });
        fd.append('links', JSON.stringify(linkLines));

        if (profileAvatarInput.files?.[0]) {
          fd.append('avatar', profileAvatarInput.files[0]);
        }

        await api.updateProfile(fd, (msg) => {
          saveBtn.textContent = msg;
        });
        showToast(
          api.getMode() === 'github'
            ? '个人名片已同步至 GitHub 仓库'
            : '个人名片已实时保存，正在自动同步至公网链接...'
        );
        closeModal('profile-modal');
        await reloadState();
      } catch (err) {
        showToast(err.message, true);
      } finally {
        saveBtn.disabled = false;
        saveBtn.textContent = origLabel;
      }
    });

    // Visitor Read-Only Preview Toggle
    document.getElementById('toggle-visitor-view-btn').addEventListener('click', () => {
      state.previewVisitorMode = true;
      updateAdminState();
      showToast('已切换为「简历访客只读视角」');
    });

    document.getElementById('exit-visitor-preview-btn').addEventListener('click', () => {
      state.previewVisitorMode = false;
      updateAdminState();
      showToast('已恢复管理员视图');
    });

    // GitHub Cloud Sync Modal
    function openGithubModal() {
      const sync = window.GitHubSync;
      const saved = sync.getConfig();
      const inferred = sync.inferRepoFromLocation();

      document.getElementById('gh-owner-input').value = saved?.owner || inferred.owner || 'wanghaiyangai-netizen';
      document.getElementById('gh-repo-input').value = saved?.repo || inferred.repo || 'wanghaiyangai-netizen.github.io';
      document.getElementById('gh-branch-input').value = saved?.branch || inferred.branch || 'main';
      document.getElementById('gh-token-input').value = saved?.token || '';

      const mode = api.getMode();
      const badge = document.getElementById('gh-mode-badge');
      badge.classList.toggle('active', mode === 'github');
      if (mode === 'github') {
        badge.textContent = `● GitHub 云端直传已激活 (${saved.owner}/${saved.repo})`;
      } else if (mode === 'local') {
        badge.textContent = '● 本地 Node.js 开发环境（修改自动同步至 GitHub Pages）';
      } else {
        badge.textContent = '● 静态访客模式（输入 Token 后即可直接在线上传）';
      }

      document.getElementById('export-static-zip-link').classList.toggle('hidden', !api.hasLocalServer());
      document.getElementById('gh-init-push-btn').classList.toggle('hidden', !api.hasLocalServer());
      document.getElementById('gh-disconnect-btn').classList.toggle('hidden', !sync.isActive());
      document.getElementById('gh-sync-status').classList.add('hidden');

      openModal('github-config-modal');
    }

    document.getElementById('open-github-modal-btn').addEventListener('click', openGithubModal);
    document.getElementById('footer-admin-btn').addEventListener('click', openGithubModal);

    document.getElementById('sync-public-btn').addEventListener('click', async () => {
      const btn = document.getElementById('sync-public-btn');
      const orig = btn.textContent;
      btn.disabled = true;
      btn.textContent = '正在同步...';
      try {
        const res = await api.publishToPages();
        showToast(
          res && res.changed
            ? '已同步最新修改至公网简历链接（约 30 秒生效）✓'
            : '公网简历链接已是最新版本 ✓'
        );
      } catch (err) {
        showToast(`同步失败: ${err.message}`, true);
      } finally {
        btn.disabled = false;
        btn.textContent = orig;
      }
    });

    function readGithubFormInputs() {
      return {
        owner: document.getElementById('gh-owner-input').value.trim(),
        repo: document.getElementById('gh-repo-input').value.trim(),
        branch: document.getElementById('gh-branch-input').value.trim() || 'main',
        token: document.getElementById('gh-token-input').value.trim()
      };
    }

    document.getElementById('gh-config-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const sync = window.GitHubSync;
      const statusBox = document.getElementById('gh-sync-status');
      const saveBtn = document.getElementById('gh-save-btn');
      saveBtn.disabled = true;
      statusBox.classList.remove('hidden', 'error');
      statusBox.textContent = '正在校验 GitHub 仓库与 Token 权限...';

      try {
        const inputCfg = readGithubFormInputs();
        const verified = await sync.verifyRepo(inputCfg);
        sync.saveConfig({
          owner: verified.owner,
          repo: verified.repo,
          branch: verified.branch,
          token: inputCfg.token,
          enabled: true
        });
        api.clearSessionCache();
        state.previewVisitorMode = false;
        updateAdminState();

        statusBox.textContent = verified.hasDb
          ? `连接成功！已启用 ${verified.owner}/${verified.repo} (${verified.branch}) 云端直传。`
          : `连接成功！仓库 ${verified.owner}/${verified.repo} 已就绪，请点击左侧「一键将当前全站推送到该 GitHub 仓库」完成首次发布。`;
        document.getElementById('gh-mode-badge').classList.add('active');
        document.getElementById('gh-mode-badge').textContent = `● GitHub 云端直传已激活 (${verified.owner}/${verified.repo})`;
        document.getElementById('gh-disconnect-btn').classList.remove('hidden');

        showToast('GitHub 云端直传已解锁');
        await reloadState();
      } catch (err) {
        statusBox.classList.add('error');
        statusBox.textContent = `校验失败：${err.message}`;
      } finally {
        saveBtn.disabled = false;
      }
    });

    document.getElementById('gh-init-push-btn').addEventListener('click', async () => {
      const sync = window.GitHubSync;
      const statusBox = document.getElementById('gh-sync-status');
      const pushBtn = document.getElementById('gh-init-push-btn');
      pushBtn.disabled = true;
      statusBox.classList.remove('hidden', 'error');
      statusBox.textContent = '正在校验仓库权限并准备全站静态文件...';

      try {
        const inputCfg = readGithubFormInputs();
        const verified = await sync.verifyRepo(inputCfg);
        const activeCfg = {
          owner: verified.owner,
          repo: verified.repo,
          branch: verified.branch,
          token: inputCfg.token,
          enabled: true
        };
        sync.saveConfig(activeCfg);

        const files = await api.getStaticFilesList();
        await sync.pushFullSite(activeCfg, files, (msg) => {
          statusBox.textContent = msg;
        });

        api.clearSessionCache();
        updateAdminState();
        document.getElementById('gh-disconnect-btn').classList.remove('hidden');

        const isUserSite = verified.repo.toLowerCase() === `${verified.owner.toLowerCase()}.github.io`;
        const pagesUrl = isUserSite
          ? `https://${verified.owner}.github.io/`
          : `https://${verified.owner}.github.io/${verified.repo}/`;

        statusBox.textContent = `全站已推送至 ${verified.owner}/${verified.repo} (${verified.branch})！到仓库 Settings -> Pages 启用分支部署后，简历链接即为：${pagesUrl}`;
        showToast('全站文件已成功推送到 GitHub！');
      } catch (err) {
        statusBox.classList.add('error');
        statusBox.textContent = `推送失败：${err.message}`;
      } finally {
        pushBtn.disabled = false;
      }
    });

    document.getElementById('gh-disconnect-btn').addEventListener('click', async () => {
      window.GitHubSync.clearConfig();
      api.clearSessionCache();
      state.previewVisitorMode = false;
      updateAdminState();
      closeModal('github-config-modal');
      showToast('已清除本地 GitHub Token 并切回默认视角');
      await reloadState();
    });

    return { openGithubModal };
  }

  document.addEventListener('DOMContentLoaded', async () => {
    await api.init();
    updateAdminState();
    const { openGithubModal } = bindEvents();
    try {
      await reloadState();
    } catch (err) {
      showToast(`加载数据失败: ${err.message}`, true);
    }
    if (new URLSearchParams(window.location.search).get('admin') === '1') {
      openGithubModal();
    }
  });
})();
