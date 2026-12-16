(function () {
  const STORAGE_KEY = 'showcase_gh_config';

  function getTools() {
    return window.BrowserShowcaseTools;
  }

  function getConfig() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : null;
    } catch (_) {
      return null;
    }
  }

  function saveConfig(cfg) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg));
  }

  function clearConfig() {
    localStorage.removeItem(STORAGE_KEY);
  }

  function isActive() {
    const cfg = getConfig();
    return Boolean(cfg && cfg.enabled && cfg.owner && cfg.repo && cfg.token);
  }

  function inferRepoFromLocation() {
    const host = window.location.hostname || '';
    if (host.endsWith('.github.io')) {
      const owner = host.split('.')[0];
      const segs = window.location.pathname.split('/').filter(Boolean);
      const repo = segs.length > 0 ? segs[0] : `${owner}.github.io`;
      return { owner, repo, branch: 'main' };
    }
    return { owner: '', repo: '', branch: 'main' };
  }

  function apiBaseFor(cfg) {
    return (cfg && cfg.apiBase ? cfg.apiBase : 'https://api.github.com').replace(/\/+$/, '');
  }

  async function ghRequest(cfg, apiPath, options = {}) {
    const url = `${apiBaseFor(cfg)}${apiPath}`;
    const headers = {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${cfg.token}`,
      'X-GitHub-Api-Version': '2022-11-28',
      ...(options.headers || {})
    };
    const res = await fetch(url, {
      ...options,
      cache: 'no-store',
      headers
    });

    const text = await res.text();
    let data = null;
    try {
      data = text ? JSON.parse(text) : null;
    } catch (_) {
      data = text;
    }

    if (!res.ok) {
      const err = new Error(
        (data && data.message) || `GitHub API 请求失败 (${res.status})`
      );
      err.status = res.status;
      err.data = data;
      throw err;
    }
    return data;
  }

  async function verifyRepo(cfg) {
    if (!cfg || !cfg.owner || !cfg.repo || !cfg.token) {
      throw new Error('请填写 GitHub 用户名、仓库名和 Token');
    }

    const repoInfo = await ghRequest(
      cfg,
      `/repos/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(cfg.repo)}`
    );

    if (repoInfo.permissions && repoInfo.permissions.push === false) {
      throw new Error('当前 Token 没有该仓库的写入权限，请确保勾选 Contents: Read and write');
    }

    const branch = (cfg.branch || repoInfo.default_branch || 'main').trim();
    let hasDb = false;
    try {
      await ghRequest(
        cfg,
        `/repos/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(cfg.repo)}/contents/data/db.json?ref=${encodeURIComponent(branch)}`
      );
      hasDb = true;
    } catch (err) {
      if (err.status !== 404 && err.status !== 409) throw err;
    }

    return {
      owner: repoInfo.owner?.login || cfg.owner,
      repo: repoInfo.name || cfg.repo,
      branch,
      private: Boolean(repoInfo.private),
      hasDb
    };
  }

  async function ensureBranchExists(cfg) {
    const branch = cfg.branch || 'main';
    const base = `/repos/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(cfg.repo)}`;
    try {
      const ref = await ghRequest(cfg, `${base}/git/ref/heads/${encodeURIComponent(branch)}`);
      return ref.object.sha;
    } catch (err) {
      if (err.status !== 404 && err.status !== 409) throw err;
      // Empty repo or missing branch: bootstrap initial commit via Contents API
      await ghRequest(cfg, `${base}/contents/.nojekyll`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: 'chore: initialize showcase site',
          content: '',
          branch
        })
      });
      const ref = await ghRequest(cfg, `${base}/git/ref/heads/${encodeURIComponent(branch)}`);
      return ref.object.sha;
    }
  }

  async function fetchRemoteTextFile(cfg, repoPath) {
    const branch = cfg.branch || 'main';
    const base = `/repos/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(cfg.repo)}`;
    const encodedPath = repoPath
      .split('/')
      .map((s) => encodeURIComponent(s))
      .join('/');
    const data = await ghRequest(
      cfg,
      `${base}/contents/${encodedPath}?ref=${encodeURIComponent(branch)}`
    );

    if (data && data.content) {
      return getTools().base64ToUtf8(data.content);
    }
    if (data && data.sha) {
      const blob = await ghRequest(cfg, `${base}/git/blobs/${data.sha}`);
      return getTools().base64ToUtf8(blob.content);
    }
    throw new Error(`无法读取远程仓库文件: ${repoPath}`);
  }

  async function fetchRemoteDb(cfg) {
    const text = await fetchRemoteTextFile(cfg, 'data/db.json');
    return JSON.parse(text);
  }

  async function commitChanges(cfg, { message, upserts = [], deletePrefixes = [], onProgress }) {
    const branch = cfg.branch || 'main';
    const base = `/repos/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(cfg.repo)}`;

    if (onProgress) onProgress(`正在连接仓库 ${cfg.owner}/${cfg.repo}...`);
    const latestCommitSha = await ensureBranchExists(cfg);

    const commitData = await ghRequest(cfg, `${base}/git/commits/${latestCommitSha}`);
    const baseTreeSha = commitData.tree.sha;

    // Upload all blobs concurrently (pool size 4)
    const treeEntries = [];
    const upsertPathSet = new Set(upserts.map((u) => u.path));
    let completed = 0;
    const total = upserts.length;
    let cursor = 0;

    async function worker() {
      while (cursor < total) {
        const idx = cursor++;
        const item = upserts[idx];
        const blob = await ghRequest(cfg, `${base}/git/blobs`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            content: item.base64,
            encoding: 'base64'
          })
        });
        treeEntries.push({
          path: item.path,
          mode: '100644',
          type: 'blob',
          sha: blob.sha
        });
        completed += 1;
        if (onProgress) {
          onProgress(`正在上传文件到 GitHub (${completed}/${total})...`);
        }
      }
    }

    if (total > 0) {
      const workers = Array.from({ length: Math.min(4, total) }, () => worker());
      await Promise.all(workers);
    }

    // Handle deletions via recursive tree lookup
    if (deletePrefixes.length > 0) {
      if (onProgress) onProgress('正在清理已删除的旧文件...');
      const fullTree = await ghRequest(cfg, `${base}/git/trees/${baseTreeSha}?recursive=1`);
      for (const entry of fullTree.tree || []) {
        if (entry.type !== 'blob') continue;
        if (upsertPathSet.has(entry.path)) continue;
        const shouldDelete = deletePrefixes.some(
          (prefix) => entry.path === prefix || entry.path.startsWith(prefix.endsWith('/') ? prefix : `${prefix}/`)
        );
        if (shouldDelete) {
          treeEntries.push({
            path: entry.path,
            mode: '100644',
            type: 'blob',
            sha: null
          });
        }
      }
    }

    if (onProgress) onProgress('正在生成原子提交...');
    const newTree = await ghRequest(cfg, `${base}/git/trees`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        base_tree: baseTreeSha,
        tree: treeEntries
      })
    });

    const newCommit = await ghRequest(cfg, `${base}/git/commits`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: message || 'chore: update showcase',
        tree: newTree.sha,
        parents: [latestCommitSha]
      })
    });

    await ghRequest(cfg, `${base}/git/refs/heads/${encodeURIComponent(branch)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sha: newCommit.sha,
        force: false
      })
    });

    if (onProgress) onProgress('已提交至 GitHub 仓库 ✓');
    return newCommit.sha;
  }

  async function pushFullSite(cfg, manifestFiles, onProgress) {
    const tools = getTools();
    const upserts = [];
    const total = manifestFiles.length;
    for (let i = 0; i < total; i++) {
      const item = manifestFiles[i];
      if (onProgress) {
        onProgress(`正在读取本地文件 (${i + 1}/${total}): ${item.repoPath}`);
      }
      const res = await fetch(item.fetchUrl, { cache: 'no-store' });
      if (!res.ok) {
        throw new Error(`读取文件失败: ${item.fetchUrl}`);
      }
      const buf = await res.arrayBuffer();
      upserts.push({
        path: item.repoPath,
        base64: tools.arrayBufferToBase64(buf)
      });
    }

    return commitChanges(cfg, {
      message: 'feat: publish personal showcase static site',
      upserts,
      onProgress
    });
  }

  window.GitHubSync = {
    getConfig,
    saveConfig,
    clearConfig,
    isActive,
    inferRepoFromLocation,
    verifyRepo,
    fetchRemoteDb,
    fetchRemoteTextFile,
    commitChanges,
    pushFullSite
  };
})();
