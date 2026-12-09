/* ============================================================
   app.js · 作品集交互逻辑
   ------------------------------------------------------------
   依赖：works.js（window.PORTFOLIO_CONFIG / window.PORTFOLIO_WORKS）
   功能：站点信息渲染、作品统计、分类筛选、实时搜索、
         网格/列表视图、收藏（localStorage）、详情弹窗、
         大图查看、键盘快捷键（Esc / ← / →）、Toast、邮箱复制
   ============================================================ */
(function () {
  'use strict';

  /* ---------------- 数据 ---------------- */
  const CONFIG = window.PORTFOLIO_CONFIG || {};
  const RAW_WORKS = Array.isArray(window.PORTFOLIO_WORKS) ? window.PORTFOLIO_WORKS : [];
  const TYPE_LABEL = { video: '视频', project: '项目' };
  const LS_FAV = 'portfolio.favorites.v1';   // 收藏记录
  const LS_VIEW = 'portfolio.view.v1';       // 网格 / 列表视图

  const ICONS = {
    star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.6l2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8z"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.2v13.6l11.2-6.8z"/></svg>',
    external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9"/><path d="M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/></svg>',
    zoom: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5M11 8v6M8 11h6"/></svg>',
    image: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M21 16l-5-5-9 9"/></svg>',
    video: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9.5v5l4.5-2.5z"/></svg>',
  };

  function normalizeWork(raw, index) {
    const w = Object.assign({}, raw);
    w.id = w.id ? String(w.id) : 'work-' + (index + 1);
    if (w.type !== 'video') w.type = 'project';
    w.tags = Array.isArray(w.tags) ? w.tags.map(String) : [];
    w.tools = Array.isArray(w.tools) ? w.tools.map(String) : [];
    w.images = Array.isArray(w.images) ? w.images.map(String) : [];
    w.links = Array.isArray(w.links) ? w.links.filter(l => l && l.url) : [];
    return w;
  }
  const works = RAW_WORKS.map(normalizeWork);

  const state = {
    filter: 'all',            // all | video | project | fav
    query: '',
    view: loadView(),         // grid | list
    favs: loadFavs(),         // 收藏的作品 id 数组
    currentId: null,          // 当前弹窗打开的作品 id
    lastFocus: null,          // 打开弹窗前的焦点元素
    lightbox: { images: [], index: 0, trigger: null },
  };

  let filtered = [];          // 当前筛选结果
  let toastTimer = 0;
  let modalHideTimer = 0;
  let searchTimer = 0;
  const el = {};

  /* ---------------- 工具函数 ---------------- */
  function byId(id) { return document.getElementById(id); }

  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function paragraphs(text) {
    return String(text || '').split(/\n\s*\n/)
      .map(s => s.trim()).filter(Boolean)
      .map(s => '<p>' + esc(s).replace(/\n/g, '<br>') + '</p>').join('');
  }

  function formatDate(value, short) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value || '').trim());
    if (!m) return String(value || '');
    return short ? m[1] + '.' + m[2] : m[1] + ' 年 ' + Number(m[2]) + ' 月 ' + Number(m[3]) + ' 日';
  }

  function storageGet(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }
  function storageSet(key, value) {
    try { window.localStorage.setItem(key, value); return true; } catch (e) { return false; }
  }
  function loadFavs() {
    try {
      const arr = JSON.parse(storageGet(LS_FAV) || '[]');
      return Array.isArray(arr) ? arr.filter(id => typeof id === 'string') : [];
    } catch (e) { return []; }
  }
  function loadView() {
    return storageGet(LS_VIEW) === 'list' ? 'list' : 'grid';
  }
  function isFav(id) { return state.favs.indexOf(id) !== -1; }

  function searchText(w) {
    return [w.title, w.description, w.content, TYPE_LABEL[w.type], w.tags.join(' '), w.tools.join(' ')]
      .join(' ').toLowerCase();
  }

  function toast(message) {
    el.toast.textContent = message;
    el.toast.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove('is-show'), 2200);
  }

  function lockScroll(on) {
    if (on) {
      // 补偿滚动条消失造成的横向位移
      const sbw = window.innerWidth - document.documentElement.clientWidth;
      document.body.style.paddingRight = sbw > 0 ? sbw + 'px' : '';
      document.body.classList.add('modal-open');
    } else {
      document.body.classList.remove('modal-open');
      document.body.style.paddingRight = '';
    }
  }

  /* ---------------- 渲染：站点信息 ---------------- */
  function socialLinksHTML(cls) {
    const list = (Array.isArray(CONFIG.socials) ? CONFIG.socials : []).filter(s => s && s.url);
    return list.map(s =>
      '<a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' +
      esc(s.label || s.url) + ICONS.external + '</a>').join('');
  }

  function renderIdentity() {
    const name = CONFIG.name || '作品集';
    document.title = name + ' · 作品集';
    el.brand.textContent = name;
    el.heroName.textContent = name;
    el.heroRole.textContent = CONFIG.role || '';
    el.heroRole.hidden = !CONFIG.role;
    el.heroBio.innerHTML = paragraphs(CONFIG.bio);
    el.heroBio.hidden = !CONFIG.bio;
    el.footerName.textContent = name;
    el.year.textContent = String(new Date().getFullYear());

    const meta = document.querySelector('meta[name="description"]');
    if (meta && CONFIG.bio) meta.setAttribute('content', CONFIG.bio.replace(/\s+/g, ' ').trim().slice(0, 150));

    const socials = socialLinksHTML();
    el.heroSocials.innerHTML = socials;
    el.heroSocials.hidden = !socials;
    el.footerSocials.innerHTML = socials;
    el.footerSocials.hidden = !socials;

    el.emailText.textContent = CONFIG.email || '';
    el.emailBtn.hidden = !CONFIG.email;
  }

  function renderStats() {
    el.statAll.textContent = String(works.length);
    el.statVideo.textContent = String(works.filter(w => w.type === 'video').length);
    el.statProject.textContent = String(works.filter(w => w.type === 'project').length);
    el.worksTotal.textContent = works.length ? '共 ' + works.length + ' 个' : '';
  }

  /* ---------------- 渲染：筛选 / 画廊 ---------------- */
  function getFiltered() {
    const terms = state.query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return works.filter(w => {
      if (state.filter === 'video' && w.type !== 'video') return false;
      if (state.filter === 'project' && w.type !== 'project') return false;
      if (state.filter === 'fav' && !isFav(w.id)) return false;
      if (terms.length) {
        const hay = searchText(w);
        if (!terms.every(t => hay.indexOf(t) !== -1)) return false;
      }
      return true;
    });
  }

  function renderTabs() {
    const counts = {
      all: works.length,
      video: works.filter(w => w.type === 'video').length,
      project: works.filter(w => w.type === 'project').length,
      fav: state.favs.filter(id => works.some(w => w.id === id)).length,
    };
    el.tabs.forEach(btn => {
      const key = btn.dataset.filter || 'all';
      const active = key === state.filter;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      const count = btn.querySelector('[data-count]');
      if (count) count.textContent = String(counts[key] || 0);
    });
  }

  function renderViewToggle() {
    el.viewBtns.forEach(btn => {
      const active = btn.dataset.view === state.view;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function cardHTML(w) {
    const isVideo = w.type === 'video';
    const fav = isFav(w.id);
    const tags = w.tags.slice(0, 3).map(t => '<span class="card__tag">' + esc(t) + '</span>').join('');
    return (
      '<article class="card" data-id="' + esc(w.id) + '">' +
        '<div class="card__cover">' +
          '<button type="button" class="card__open" data-open="' + esc(w.id) + '" aria-label="查看作品：' + esc(w.title) + '">' +
            (w.cover ? '<img src="' + esc(w.cover) + '" alt="" loading="lazy" decoding="async">' : '') +
            '<span class="badge badge--type">' + (TYPE_LABEL[w.type] || '作品') + '</span>' +
            (isVideo && w.duration ? '<span class="badge badge--duration">' + esc(w.duration) + '</span>' : '') +
            (isVideo ? '<span class="play" aria-hidden="true">' + ICONS.play + '</span>' : '') +
          '</button>' +
          '<button type="button" class="fav" data-fav="' + esc(w.id) + '" aria-pressed="' + fav + '" aria-label="' +
            (fav ? '取消收藏' : '收藏') + '：' + esc(w.title) + '" title="' + (fav ? '取消收藏' : '收藏') + '">' + ICONS.star + '</button>' +
        '</div>' +
        '<div class="card__body">' +
          '<h3 class="card__title"><button type="button" data-open="' + esc(w.id) + '">' + esc(w.title) + '</button></h3>' +
          (w.description ? '<p class="card__desc">' + esc(w.description) + '</p>' : '') +
          '<div class="card__meta">' +
            (w.date ? '<time datetime="' + esc(w.date) + '">' + esc(formatDate(w.date, true)) + '</time>' : '') +
            tags +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function emptyHTML() {
    if (state.filter === 'fav' && !state.query.trim()) {
      return '<h3 class="empty__title">还没有收藏</h3>' +
        '<p>点击卡片右上角的 ☆ 收藏喜欢的作品，收藏会保存在当前浏览器中。</p>' +
        '<button type="button" class="btn" data-empty-action="all">查看全部作品</button>';
    }
    if (state.query.trim() || state.filter !== 'all') {
      return '<h3 class="empty__title">没有匹配的作品</h3>' +
        '<p>试试更换关键词，或切换到其他分类。</p>' +
        '<button type="button" class="btn" data-empty-action="reset">清除筛选与搜索</button>';
    }
    return '<h3 class="empty__title">还没有作品</h3><p>打开 works.js，在 PORTFOLIO_WORKS 中添加第一条作品记录。</p>';
  }

  function renderSummary() {
    const n = filtered.length;
    const q = state.query.trim();
    let text;
    if (q) text = '找到 ' + n + ' 个与「' + q + '」匹配的作品';
    else if (state.filter === 'fav') text = '已收藏 ' + n + ' 个作品';
    else if (state.filter === 'all') text = '共 ' + n + ' 个作品';
    else text = (TYPE_LABEL[state.filter] || '') + ' · ' + n + ' 个作品';
    el.summary.textContent = text;
  }

  function renderGallery() {
    filtered = getFiltered();
    el.gallery.classList.toggle('gallery--list', state.view === 'list');
    el.gallery.innerHTML = filtered.map(cardHTML).join('');
    el.empty.hidden = filtered.length > 0;
    if (!filtered.length) el.empty.innerHTML = emptyHTML();
    renderSummary();
  }

  function renderAll() {
    renderStats();
    renderTabs();
    renderGallery();
  }

  /* ---------------- 收藏 ---------------- */
  function toggleFav(id) {
    const index = state.favs.indexOf(id);
    const work = works.find(w => w.id === id);
    if (index === -1) state.favs.push(id); else state.favs.splice(index, 1);
    if (!storageSet(LS_FAV, JSON.stringify(state.favs)) && index === -1) {
      toast('浏览器禁用了本地存储，本次收藏不会被保存');
    } else {
      toast((index === -1 ? '已收藏' : '已取消收藏') + (work ? '：' + work.title : ''));
    }
    if (state.filter === 'fav') {
      renderTabs();
      renderGallery();
      return;
    }
    // 原地更新收藏按钮，避免整页重绘导致焦点丢失
    el.gallery.querySelectorAll('[data-fav]').forEach(btn => {
      if (btn.dataset.fav !== id) return;
      const on = index === -1;
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.setAttribute('aria-label', (on ? '取消收藏' : '收藏') + (work ? '：' + work.title : ''));
      btn.title = on ? '取消收藏' : '收藏';
    });
    renderTabs();
  }

  /* ---------------- 详情弹窗 ---------------- */
  function currentWork() { return works.find(w => w.id === state.currentId) || null; }

  function buildVideo(w) {
    const title = esc(w.title);
    const type = String(w.videoType || 'mp4').toLowerCase();
    if (type === 'bilibili' && w.bvid) {
      return '<div class="player"><iframe src="https://player.bilibili.com/player.html?bvid=' + encodeURIComponent(w.bvid) +
        '&page=1&autoplay=0&danmaku=0&high_quality=1" scrolling="no" frameborder="0" allowfullscreen="true"' +
        ' referrerpolicy="no-referrer" loading="lazy" title="' + title + ' · 哔哩哔哩"></iframe></div>';
    }
    if (type === 'youtube' && w.youtubeId) {
      return '<div class="player"><iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(w.youtubeId) +
        '?autoplay=0&rel=0" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"' +
        ' allowfullscreen referrerpolicy="strict-origin-when-cross-origin" loading="lazy" title="' + title + ' · YouTube"></iframe></div>';
    }
    if (w.videoUrl) {
      return '<div class="player"><video controls playsinline preload="metadata" src="' + esc(w.videoUrl) +
        '" poster="' + esc(w.poster || w.cover || '') + '" title="' + title + '"></video></div>';
    }
    return '<div class="player player--placeholder">' + ICONS.video + '<span>视频源未配置</span></div>';
  }

  function lightboxImages(w) {
    return w.images.length ? w.images : (w.cover ? [w.cover] : []);
  }

  function buildHero(w) {
    const src = lightboxImages(w)[0];
    if (!src) return '<div class="player player--placeholder">' + ICONS.image + '<span>暂无图片</span></div>';
    return '<div class="modal__hero" data-lightbox="0" role="button" tabindex="0" aria-label="放大查看图片">' +
      '<img src="' + esc(src) + '" alt="' + esc(w.title) + '"><span class="modal__zoom" aria-hidden="true">' + ICONS.zoom + '</span></div>';
  }

  function chips(list, extraClass) {
    return '<div class="chips">' + list.map(t =>
      '<span class="chip ' + (extraClass || '') + '">' + esc(t) + '</span>').join('') + '</div>';
  }

  function section(title, inner) {
    return '<div class="modal__section"><h4>' + esc(title) + '</h4>' + inner + '</div>';
  }

  function buildModalBody(w) {
    const isVideo = w.type === 'video';
    const meta = [
      '<span class="chip chip--type">' + (TYPE_LABEL[w.type] || '作品') + '</span>',
      w.date ? '<time datetime="' + esc(w.date) + '">' + esc(formatDate(w.date)) + '</time>' : '',
      isVideo && w.duration ? '<span class="mono">' + esc(w.duration) + '</span>' : '',
    ].filter(Boolean).join('');

    const sections = [];
    const text = String(w.content || w.description || '').trim();
    if (text) sections.push('<div class="modal__text">' + paragraphs(text) + '</div>');
    if (w.tags.length) sections.push(section('标签', chips(w.tags)));
    if (w.tools.length) sections.push(section('工具 / 技术栈', chips(w.tools, 'chip--tool')));
    if (!isVideo && w.images.length > 1) {
      sections.push(section('截图 · ' + w.images.length + ' 张',
        '<div class="thumbs">' + w.images.map((src, i) =>
          '<button type="button" data-lightbox="' + i + '" class="' + (i === 0 ? 'is-active' : '') + '" aria-label="放大第 ' + (i + 1) + ' 张图片">' +
          '<img src="' + esc(src) + '" alt="" loading="lazy" decoding="async"></button>').join('') + '</div>'));
    }
    if (!isVideo && w.links.length) {
      sections.push('<div class="modal__section modal__links">' + w.links.map(l =>
        '<a class="btn btn--link" href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' +
        esc(l.label || l.url) + ICONS.external + '</a>').join('') + '</div>');
    }

    return (isVideo ? buildVideo(w) : buildHero(w)) +
      '<div class="modal__content">' +
        '<h3 class="modal__title" id="modal-title">' + esc(w.title) + '</h3>' +
        '<div class="modal__meta">' + meta + '</div>' +
        sections.join('') +
      '</div>';
  }

  function updateModalNav() {
    const list = filtered.length ? filtered : works;
    const pos = list.findIndex(w => w.id === state.currentId);
    el.modalCounter.textContent = (pos + 1) + ' / ' + list.length;
    const single = list.length < 2;
    el.modalPrev.disabled = single;
    el.modalNext.disabled = single;
  }

  function openModal(id, opts) {
    opts = opts || {};
    const work = works.find(w => w.id === id);
    if (!work) return;
    const wasOpen = !!state.currentId;
    if (wasOpen) {
      destroyMedia();
    } else {
      state.lastFocus = document.activeElement;
      lockScroll(true);
    }
    state.currentId = id;
    el.modalBody.innerHTML = buildModalBody(work);
    el.modalBody.scrollTop = 0;

    const mode = opts.history || (wasOpen ? 'replace' : 'push');
    if (mode !== 'none') setHash(id, mode === 'push');

    if (!wasOpen) {
      clearTimeout(modalHideTimer);
      el.modal.hidden = false;
      el.modal.setAttribute('aria-hidden', 'false');
      requestAnimationFrame(() => { if (state.currentId) el.modal.classList.add('is-open'); });
    }
    if (!el.modalDialog.contains(document.activeElement) || !wasOpen) {
      el.modalDialog.focus({ preventScroll: true });
    }
    updateModalNav();
  }

  function destroyMedia() {
    // 暂停 <video> 并释放资源；清空 <iframe> 防止后台继续播放
    el.modalBody.querySelectorAll('video').forEach(v => {
      try { v.pause(); } catch (e) { /* ignore */ }
      v.removeAttribute('src');
      v.querySelectorAll('source').forEach(s => s.removeAttribute('src'));
      try { v.load(); } catch (e) { /* ignore */ }
    });
    el.modalBody.querySelectorAll('iframe').forEach(f => { f.src = 'about:blank'; });
  }

  function closeModal(opts) {
    opts = opts || {};
    if (!state.currentId) return;
    destroyMedia();
    closeLightbox(true);
    el.modalBody.innerHTML = '';
    state.currentId = null;
    el.modal.classList.remove('is-open');
    lockScroll(false);
    restoreFocus();
    el.modal.setAttribute('aria-hidden', 'true');
    clearTimeout(modalHideTimer);
    modalHideTimer = setTimeout(() => { if (!state.currentId) el.modal.hidden = true; }, 220);
    if (!opts.keepHash) clearHash();
  }

  function restoreFocus() {
    const target = state.lastFocus;
    if (target && document.contains(target) && typeof target.focus === 'function') {
      target.focus({ preventScroll: true });
    } else if (el.search) {
      el.search.focus({ preventScroll: true });
    }
    state.lastFocus = null;
  }

  function stepModal(dir) {
    const list = filtered.length ? filtered : works;
    if (list.length < 2) return;
    const pos = list.findIndex(w => w.id === state.currentId);
    const next = list[(pos + dir + list.length) % list.length];
    openModal(next.id, { history: 'replace' });
  }

  /* ---------------- 大图查看器 ---------------- */
  function openLightbox(work, index) {
    const images = lightboxImages(work);
    if (!images.length) return;
    state.lightbox = { images, index: Math.max(0, Math.min(index || 0, images.length - 1)), trigger: document.activeElement };
    el.lightbox.hidden = false;
    renderLightbox();
    el.lightboxClose.focus({ preventScroll: true });
  }

  function renderLightbox() {
    const lb = state.lightbox;
    el.lightboxImg.src = lb.images[lb.index];
    el.lightboxImg.alt = '第 ' + (lb.index + 1) + ' 张图片';
    const multi = lb.images.length > 1;
    el.lightboxPrev.hidden = !multi;
    el.lightboxNext.hidden = !multi;
    el.lightboxCounter.textContent = multi ? (lb.index + 1) + ' / ' + lb.images.length : '';
    // 预加载相邻图片
    [lb.index + 1, lb.index - 1].forEach(i => {
      const src = lb.images[(i + lb.images.length) % lb.images.length];
      if (src && multi) { const img = new Image(); img.src = src; }
    });
  }

  function stepLightbox(dir) {
    const lb = state.lightbox;
    if (lb.images.length < 2) return;
    lb.index = (lb.index + dir + lb.images.length) % lb.images.length;
    renderLightbox();
  }

  function closeLightbox(silent) {
    if (el.lightbox.hidden) return;
    el.lightbox.hidden = true;
    el.lightboxImg.removeAttribute('src');
    const trigger = state.lightbox.trigger;
    state.lightbox = { images: [], index: 0, trigger: null };
    if (!silent && trigger && document.contains(trigger)) trigger.focus({ preventScroll: true });
  }

  /* ---------------- URL Hash（分享链接 / 浏览器前进后退） ---------------- */
  function parseHash() {
    const m = /^#w-(.+)$/.exec(location.hash);
    if (!m) return null;
    try { return decodeURIComponent(m[1]); } catch (e) { return m[1]; }
  }
  function setHash(id, push) {
    const hash = '#w-' + encodeURIComponent(id);
    try {
      if (push) history.pushState(null, '', hash); else history.replaceState(null, '', hash);
    } catch (e) {
      location.hash = hash;
    }
  }
  function clearHash() {
    try {
      history.replaceState(null, '', location.pathname + location.search);
    } catch (e) {
      if (location.hash) location.hash = '';
    }
  }

  function onHashChange() {
    const id = parseHash();
    if (id === null) {                       // 返回到无 hash 的历史记录 → 关闭弹窗
      if (state.currentId) closeModal({ keepHash: true });
      return;
    }
    if (!works.some(w => w.id === id)) {     // 无效链接
      clearHash();
      if (state.currentId) closeModal({ keepHash: true });
      return;
    }
    if (id !== state.currentId) openModal(id, { history: 'none' });
  }

  /* ---------------- 键盘 ---------------- */
  function trapFocus(container, e) {
    const focusables = Array.from(container.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'))
      .filter(node => node.offsetParent !== null || node === document.activeElement);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = document.activeElement;
    if (e.shiftKey && (active === first || !container.contains(active))) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && (active === last || !container.contains(active))) { e.preventDefault(); first.focus(); }
  }

  function onKeydown(e) {
    if (!el.lightbox.hidden) {
      if (e.key === 'Escape') { e.preventDefault(); closeLightbox(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); stepLightbox(-1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); stepLightbox(1); }
      else if (e.key === 'Tab') trapFocus(el.lightbox, e);
      return;
    }
    if (!state.currentId) return;
    if (e.key === 'Escape') { e.preventDefault(); closeModal(); return; }
    if (e.key === 'Tab') { trapFocus(el.modalDialog, e); return; }
    // 焦点在 <video> 原生控件上时，方向键交给播放器
    if (e.target && e.target.closest && e.target.closest('video')) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); stepModal(-1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); stepModal(1); }
  }

  /* ---------------- 邮箱复制 ---------------- */
  function legacyCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    ta.remove();
    return ok;
  }

  async function copyEmail() {
    const email = CONFIG.email;
    if (!email) return;
    let ok = false;
    if (navigator.clipboard && window.isSecureContext) {
      try { await navigator.clipboard.writeText(email); ok = true; } catch (e) { ok = false; }
    }
    if (!ok) ok = legacyCopy(email);
    toast(ok ? '邮箱已复制：' + email : '复制失败，邮箱：' + email);
  }

  /* ---------------- 事件绑定 ---------------- */
  function onGalleryClick(e) {
    const favBtn = e.target.closest('[data-fav]');
    if (favBtn) { toggleFav(favBtn.dataset.fav); return; }
    const openBtn = e.target.closest('[data-open]');
    if (openBtn) openModal(openBtn.dataset.open);
  }

  function onEmptyClick(e) {
    const btn = e.target.closest('[data-empty-action]');
    if (!btn) return;
    if (btn.dataset.emptyAction === 'reset') {
      state.query = '';
      el.search.value = '';
      el.searchClear.hidden = true;
    }
    state.filter = 'all';
    renderTabs();
    renderGallery();
  }

  function onLightboxClick(e) {
    if (e.target.closest('#lightbox-prev')) { stepLightbox(-1); return; }
    if (e.target.closest('#lightbox-next')) { stepLightbox(1); return; }
    if (e.target.closest('#lightbox-close')) { closeLightbox(); return; }
    closeLightbox();     // 点击空白处或图片本身关闭
  }

  function bindEvents() {
    el.tabs.forEach(btn => btn.addEventListener('click', () => {
      state.filter = btn.dataset.filter || 'all';
      renderTabs();
      renderGallery();
    }));

    el.search.addEventListener('input', () => {
      const value = el.search.value;
      el.searchClear.hidden = !value;
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => { state.query = value; renderGallery(); }, 80);
    });
    el.search.addEventListener('search', () => {     // 部分浏览器原生「清除」按钮
      state.query = el.search.value;
      el.searchClear.hidden = !state.query;
      renderGallery();
    });
    el.searchClear.addEventListener('click', () => {
      state.query = '';
      el.search.value = '';
      el.searchClear.hidden = true;
      renderGallery();
      el.search.focus();
    });

    el.viewBtns.forEach(btn => btn.addEventListener('click', () => {
      state.view = btn.dataset.view === 'list' ? 'list' : 'grid';
      storageSet(LS_VIEW, state.view);
      renderViewToggle();
      renderGallery();
    }));

    el.gallery.addEventListener('click', onGalleryClick);
    el.empty.addEventListener('click', onEmptyClick);
    el.emailBtn.addEventListener('click', copyEmail);

    el.modal.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeModal(); });
    el.modalBody.addEventListener('click', e => {
      const target = e.target.closest('[data-lightbox]');
      if (target) openLightbox(currentWork(), Number(target.dataset.lightbox));
    });
    el.modalBody.addEventListener('keydown', e => {
      const target = e.target.closest('[data-lightbox]');
      if (target && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        openLightbox(currentWork(), Number(target.dataset.lightbox));
      }
    });
    el.modalPrev.addEventListener('click', () => stepModal(-1));
    el.modalNext.addEventListener('click', () => stepModal(1));

    el.lightbox.addEventListener('click', onLightboxClick);
    document.addEventListener('keydown', onKeydown);
    window.addEventListener('hashchange', onHashChange);
  }

  /* ---------------- 初始化 ---------------- */
  function cacheEls() {
    el.brand = byId('brand');
    el.heroName = byId('hero-name');
    el.heroRole = byId('hero-role');
    el.heroBio = byId('hero-bio');
    el.statAll = byId('stat-all');
    el.statVideo = byId('stat-video');
    el.statProject = byId('stat-project');
    el.worksTotal = byId('works-total');
    el.emailBtn = byId('email-btn');
    el.emailText = byId('email-text');
    el.heroSocials = byId('hero-socials');
    el.footerSocials = byId('footer-socials');
    el.footerName = byId('footer-name');
    el.year = byId('year');
    el.tabs = Array.from(document.querySelectorAll('#tabs .tab'));
    el.search = byId('search');
    el.searchClear = byId('search-clear');
    el.viewBtns = Array.from(document.querySelectorAll('#view-toggle button'));
    el.summary = byId('summary');
    el.gallery = byId('gallery');
    el.empty = byId('empty');
    el.modal = byId('modal');
    el.modalDialog = byId('modal-dialog');
    el.modalBody = byId('modal-body');
    el.modalClose = byId('modal-close');
    el.modalPrev = byId('modal-prev');
    el.modalNext = byId('modal-next');
    el.modalCounter = byId('modal-counter');
    el.lightbox = byId('lightbox');
    el.lightboxImg = byId('lightbox-img');
    el.lightboxClose = byId('lightbox-close');
    el.lightboxPrev = byId('lightbox-prev');
    el.lightboxNext = byId('lightbox-next');
    el.lightboxCounter = byId('lightbox-counter');
    el.toast = byId('toast');
  }

  function init() {
    cacheEls();
    if (!el.gallery || !el.modal) return;
    renderIdentity();
    renderViewToggle();
    renderAll();
    bindEvents();
    const id = parseHash();          // 支持直接打开分享链接 #w-作品ID
    if (id && works.some(w => w.id === id)) openModal(id, { history: 'none' });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
