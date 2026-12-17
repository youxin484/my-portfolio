// 直接由 index.html 加载。作品和站点配置来自先执行的 works.js。
(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const profile = window.PORTFOLIO_CONFIG || {};
  const tabs = $$('#tabs button');
  const labels = new Map(tabs.map(btn => [btn.dataset.filter, btn.textContent.trim()]));
  const technical = new Set(['engineering', 'game-3d']);
  const keys = { theme: 'portfolio.theme.v1', view: 'portfolio.view.v1' };
  const search = $('#search');
  const gallery = $('#gallery');
  const featured = $('#featured');
  const workSection = $('#works');
  const toolbar = $('#toolbar');
  const detail = $('#detail');
  const lightbox = $('#lightbox');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

  function read(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  }
  function save(key, value) {
    try { localStorage.setItem(key, value); } catch { /* 禁用存储时仍可在本页切换。 */ }
  }
  function escape(value) {
    return String(value ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
  }
  const two = n => String(n).padStart(2, '0');
  const array = values => Array.isArray(values) ? values.filter(Boolean) : [];
  const icon = (name, size = 16, filled = false) =>
    `<svg class="icon${filled ? ' filled' : ''}" width="${size}" height="${size}" aria-hidden="true"><use href="#i-${name}"/></svg>`;
  const chips = values => values.map(t => `<span>${escape(t)}</span>`).join('');
  const webURL = url => {
    try {
      const parsed = new URL(url);
      return ['https:', 'http:'].includes(parsed.protocol) ? parsed.href : '';
    } catch { return ''; }
  };

  // 同时支持快捷字段及原有 links 数组，按地址去重。
  function projectLinks(work) {
    const seen = new Set();
    const links = [
      { label: 'GitHub', url: work.github || work.githubUrl },
      { label: 'Demo', url: work.demo || work.demoUrl },
      ...array(work.links)
    ];
    return links.flatMap(link => {
      const url = webURL(link.url);
      if (!url || seen.has(url)) return [];
      seen.add(url);
      return [{ label: link.label || new URL(url).hostname, shortLabel: link.shortLabel, url }];
    });
  }

  function normalize(raw, index) {
    // 兼容旧数据的 type: "video" / "project"。分类与媒体呈现方式分别判断。
    const slug = raw.category || raw.type;
    const category = slug === 'video' || technical.has(slug) ? slug : 'engineering';
    const tags = array(raw.tags);
    const tools = array(raw.tools || raw.techStack);
    const playable = Boolean(raw.videoUrl || raw.youtubeId || raw.bvid);
    const images = array(raw.gallery || raw.images)
      .map(item => typeof item === 'string' ? { src: item } : item)
      .filter(item => item.src);
    const haystack = [
      raw.title, raw.description, raw.featuredSummary, raw.content, raw.date, labels.get(category),
      ...tags, ...tools, ...images.map(item => item.caption)
    ].join(' ').toLowerCase();
    return {
      ...raw, category, tags, tools, haystack,
      id: String(raw.id || `work-${index + 1}`),
      images, links: projectLinks(raw), credits: projectLinks({ links: raw.credits }),
      playable, isVideo: category === 'video' || raw.type === 'video' || playable
    };
  }
  const works = array(window.PORTFOLIO_WORKS).map(normalize);
  const workById = new Map(works.map(work => [work.id, work]));
  const highlights = works.filter(work => work.featured === true).slice(0, 3);
  let category = categoryFromURL();
  let visible = [];
  let current = null;
  let selection = [];
  let imageIndex = 0;

  function socialHTML(extended) {
    return array(profile.socials).map(({label, url}) => {
      if (!webURL(url)) return '';
      const name = label === 'GitHub' ? 'Github' : label === 'Bilibili' ? 'TvMinimalPlay' : 'ExternalLink';
      return `<a class="social" href="${escape(url)}" target="_blank" rel="noopener noreferrer" aria-label="${escape(label)}">
        ${icon(name, 19)}<span>${escape(label)}</span>${extended ? icon('ArrowUpRight', 17) : ''}
      </a>`;
    }).join('');
  }

  function renderProfile() {
    const name = profile.name || '作品集';
    $$('[data-name]').forEach(el => { el.textContent = name; });
    $$('.brand').forEach(el => el.setAttribute('aria-label', name + ' 首页'));
    document.title = name + ' · ' + (profile.role || '作品集').replace(' · ', '与');
    $('#intro').textContent = profile.intro || '';
    $('#bio').textContent = profile.bio || '';
    $('#year').textContent = new Date().getFullYear();
    $('#role').innerHTML = (profile.role || '').split(' · ').filter(Boolean)
      .map((role, i) => icon(i ? 'CodeXml' : 'Camera', i ? 22 : 20) + escape(role)).join('<i></i>');
    $('.intro .actions').insertAdjacentHTML('beforeend', socialHTML(false));
    $$('.socials').forEach(el => { el.innerHTML = socialHTML(true); });
    if (profile.email) {
      const email = $('.email');
      email.hidden = false;
      email.textContent = profile.email;
      email.href = 'mailto:' + profile.email;
    }
    if (webURL(profile.credit)) $('.credit').href = profile.credit;
    for (const slug of ['all', 'video', 'tech']) {
      $('#stat-' + slug).textContent = two(works.filter(w => matchesCategory(w.category, slug)).length);
    }
  }

  function applyTheme(light) {
    document.documentElement.dataset.theme = light ? 'light' : 'dark';
    $('meta[name="theme-color"]').content = light ? '#f7f9fb' : '#0b1016';
    const toggle = $('#theme');
    toggle.innerHTML = light ? icon('Moon', 18) : icon('Sun', 19);
    toggle.title = light ? '深色模式' : '浅色模式';
    toggle.setAttribute('aria-label', '切换到' + toggle.title);
  }

  function startViewfinder() {
    $('#ticks').innerHTML = Array.from({length: 72}, (_, i) =>
      `<path transform="rotate(${i * 5} 290 180)" d="M290 24v${i % 6 ? 4 : 10}"/>`).join('');
    $('.levels').innerHTML = [4,7,9,5,6,10,13,8,5,8,12,6,9,5,3].map((h, i) =>
      `<i style="height:${h}px;animation-delay:${-i * .15}s"></i>`).join('');
    const time = $('#timecode');
    let timer;
    const clock = () => {
      if (document.hidden || reduceMotion.matches) return;
      const t = performance.now() / 1000;
      time.textContent = [t / 3600 % 24, t / 60 % 60, t % 60, t * 24 % 24]
        .map(v => two(Math.floor(v))).join(':');
    };
    const observer = new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (entry.isIntersecting) timer = setInterval(clock, 1000 / 24);
    });
    observer.observe(time);
  }

  // 分类与分享地址。tech 只是两个技术分类的并集，不会作为作品分类写入数据。
  function categoryFromURL() {
    const params = new URLSearchParams(location.search);
    for (const key of ['category', 'tab']) {
      const slug = params.get(key);
      if (slug === 'tech' || labels.has(slug)) return slug;
    }
    return 'all';
  }
  function matchesCategory(slug, filter) {
    return filter === 'all' || (filter === 'tech' ? technical.has(slug) : slug === filter);
  }
  function syncCategory() {
    const url = new URL(location.href);
    url.searchParams.delete('tab');
    if (category === 'all') url.searchParams.delete('category');
    else url.searchParams.set('category', category);
    if (['#top', '#about', '#contact'].includes(url.hash)) url.hash = '#works';
    try {
      history.replaceState(history.state, '', url.href);
    } catch {
      // 部分浏览器禁止 file:// 修改查询参数，当前页面的筛选仍可用。
    }
  }
  function scrollToSection(el, smooth = true) {
    el.scrollIntoView({ block: 'start', behavior: smooth && !reduceMotion.matches ? 'smooth' : 'instant' });
  }
  function revealSearch() {
    // 无精选时也显示作品区标题，避免只有一条结果时越过标题直接滚到底部。
    scrollToSection(featured.hidden ? workSection : toolbar, false);
  }

  function externalLinks(links) {
    return links.map(({label, shortLabel, url}) => `<a href="${escape(url)}" target="_blank" rel="noopener noreferrer">
      ${icon(new URL(url).hostname === 'github.com' ? 'Github' : 'ArrowUpRight', 15)}
      ${shortLabel ? `<span class="link-full">${escape(label)}</span><span class="link-short">${escape(shortLabel)}</span>` : escape(label)}
    </a>`).join('');
  }

  const shortNames = new Map([
    ['After Effects', 'AE'], ['Motion Graphics', 'MG'], ['Premiere Pro', 'Pr'],
    ['DaVinci Resolve', 'DaVinci'], ['Sony A7M4', 'A7M4'], ['Illustrator', 'Ai']
  ]);
  function cardTags({category, tools, tags}, pinned) {
    const project = technical.has(category);
    const showTools = tools.length && (project || pinned || visible.length <= 2);
    const [first, extra] = showTools ? [tools, tags] : [tags, tools];
    const badges = [...new Set([...first, ...extra])].slice(0, first.length >= 5 ? 5 : 4);
    if (!badges.length) return '';
    // 窄卡片优先用项目自带的短标签，详情页始终保留完整技术栈。
    const compact = project && tags.length >= 4 ? tags.slice(0, 4)
      : badges.slice(0, 4).map(name => shortNames.get(name) || name);
    const hasShortNames = compact.some((name, i) => name !== badges[i]);
    return `<div class="card-tags" aria-label="${showTools ? '技术栈' : '标签'}">
      <div class="tags">${chips(badges)}</div>
      ${hasShortNames ? `<div class="tags compact">${chips(compact)}</div>` : ''}
    </div>`;
  }

  function cardHTML(work, pinned = false) {
    const {id, title, category: slug, date, duration, cover, links, playable} = work;
    const mark = slug === 'video' ? 'Film' : slug === 'game-3d' ? 'Gamepad2' : 'CodeXml';
    const action = playable ? 'Play' : work.isVideo ? '' : 'Boxes';
    const heading = pinned ? 'h4' : 'h3';
    const description = (pinned && work.featuredSummary) || work.description;
    const eager = pinned || (technical.has(slug) && category !== 'all');
    const openLabel = pinned ? '查看精选作品：' : '查看作品：';
    // 标题按钮的点击区延伸至整张卡片。外链为独立的链接，避免在按钮里嵌套交互元素。
    return `<article class="card${pinned ? ' featured-card' : ''}" data-id="${escape(id)}" data-category="${slug}">
      <div class="open-card">
        <div class="cover">
          ${cover ? `<img src="${escape(cover)}" alt="" width="960" height="540" loading="${eager ? 'eager' : 'lazy'}" decoding="async">` : ''}
          ${pinned ? '<span class="featured-badge"><i></i>FEATURED</span>' : ''}
          ${work.coverLabel ? `<span class="cover-label">${escape(work.coverLabel)}</span>` : ''}
          ${duration ? `<span class="duration">${playable ? icon('Play', 10, true) : ''}${escape(duration)}</span>` : ''}
          ${action ? `<span class="play">${icon(action, 20, playable)}</span>` : ''}
        </div>
        <div class="summary">
          <div class="card-meta">
            ${icon(mark, 14)}<span>${labels.get(slug)}</span>
            ${date ? `<i></i><time datetime="${escape(date)}">${escape(date.slice(0, 7).replace('-', '.'))}</time>` : ''}
          </div>
          <${heading} class="work-name"><button class="open-work" data-open="${escape(id)}"
            aria-label="${openLabel}${escape(title)}">${escape(title)}</button></${heading}>
          ${description ? `<p>${escape(description)}</p>` : ''}
          ${cardTags(work, pinned)}
          ${links.length ? `<div class="project-links">${externalLinks(links)}</div>` : ''}
        </div>
      </div>
    </article>`;
  }

  function renderView(view) {
    gallery.className = 'collection ' + view;
    $$('[data-view]').forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.view === view)));
  }

  function renderResults() {
    const query = search.value.trim().toLowerCase();
    const words = query.split(/\s+/).filter(Boolean);
    const matches = works.filter(work => words.every(word => work.haystack.includes(word)));
    visible = matches.filter(work => matchesCategory(work.category, category));
    // 计数基于搜索匹配集，置顶副本不重复计入。
    for (const tab of tabs) {
      const slug = tab.dataset.filter;
      const selected = category === 'tech' ? technical.has(slug) : slug === category;
      tab.setAttribute('aria-pressed', String(selected));
      $('[data-count]', tab).textContent = matches.filter(w => matchesCategory(w.category, slug)).length;
    }
    const showFeatured = highlights.length > 0 && !query && category === 'all';
    featured.hidden = !showFeatured;
    const featuredGrid = $('#featured-grid');
    if (showFeatured && !featuredGrid.childElementCount) {
      featuredGrid.style.setProperty('--columns', highlights.length);
      featuredGrid.innerHTML = highlights.map(w => cardHTML(w, true)).join('');
    }
    $('#search-clear').hidden = !search.value;
    $('.search kbd').hidden = Boolean(search.value);
    const summary = $('#summary');
    const aggregate = category === 'tech' ? 'AI与工程 + 游戏与3D · ' : '';
    summary.textContent = aggregate + '共 ' + visible.length + ' 个作品';
    summary.className = query || aggregate ? 'results' : 'sr-only';
    gallery.innerHTML = visible.map(w => cardHTML(w)).join('');
    $('#empty').hidden = visible.length !== 0;
    updateNavigation();
  }

  function chooseCategory(slug) {
    category = slug;
    syncCategory();
    renderResults();
    scrollToSection(workSection, false);
  }
  function runSearch() {
    const wasHidden = featured.hidden;
    renderResults();
    // 精选行增减时把搜索框留在视口内，尤其是移动端打开软键盘时。
    if (wasHidden !== featured.hidden || toolbar.getBoundingClientRect().top < 0) {
      revealSearch();
    }
  }

  // 详情保留原有 #w- 分享链接。翻页仅在打开卡片时的结果集内进行。
  function linkedWork() {
    if (!location.hash.startsWith('#w-')) return null;
    try { return workById.get(decodeURIComponent(location.hash.slice(3))) || null; }
    catch { return null; }
  }
  const workHash = work => '#w-' + encodeURIComponent(work.id);
  const frames = work => work.images.length ? work.images : work.cover ? [{ src: work.cover }] : [];
  const wrap = (index, length) => (index + length) % length;
  const media = $('.media', detail);

  function videoEmbed(work) {
    if (work.bvid) return 'https://player.bilibili.com/player.html?autoplay=0&danmaku=0&bvid=' + encodeURIComponent(work.bvid);
    if (work.youtubeId) return 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(work.youtubeId);
    return '';
  }
  function poster(work, failed = false) {
    const message = failed ? '视频加载失败，请稍后重试' : '暂无可播放的视频';
    return `<div class="offline">
      ${work.poster || work.cover ? `<img src="${escape(work.poster || work.cover)}" alt="${escape(work.title)}">` : ''}
      ${videoEmbed(work) ? `<button class="button-main" data-embed>${icon('Play')}播放备用视频</button>` : `<span>${message}</span>`}
    </div>`;
  }
  function showMovie(work, loadEmbed = false) {
    const player = $('#movie-panel', media) || media;
    const embed = videoEmbed(work);
    if (embed && (loadEmbed || !work.videoUrl)) {
      player.innerHTML = `<iframe src="${escape(embed)}" title="${escape(work.title)}"
        allowfullscreen allow="fullscreen; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
    } else if (work.videoUrl) {
      const video = document.createElement('video');
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      video.defaultMuted = video.muted = Boolean(work.muted);
      video.loop = Boolean(work.loop);
      video.setAttribute('aria-label', [work.title, work.videoLabel].filter(Boolean).join(' · '));
      if (work.poster || work.cover) video.poster = work.poster || work.cover;
      video.addEventListener('error', () => {
        if (video.isConnected) player.innerHTML = poster(work, true);
      });
      video.src = work.videoUrl;
      player.replaceChildren(video);
    } else {
      player.innerHTML = poster(work);
    }
  }
  function releaseVideo() {
    const video = $('video', media);
    if (video) {
      video.pause();
      video.removeAttribute('src');
      video.load();
    }
  }
  function clearMedia() {
    releaseVideo();
    media.replaceChildren();
  }
  function showMedia(work) {
    if (!work.playable) return showGallery(work);
    const clips = [work, ...array(work.alternateVideos).filter(clip => clip.videoUrl)
      .map(clip => ({ title: work.title, cover: work.cover, ...clip }))];
    if (!work.videoUrl || (!work.images.length && clips.length === 1)) return showMovie(work);

    media.innerHTML = `<div class="media-switch" role="group" aria-label="作品媒体">
      ${clips.map((clip, i) => `<button aria-controls="movie-panel" aria-pressed="${i === 0}" data-clip="${i}">${icon(i ? 'Camera' : 'Film', 16)}${escape(clip.videoLabel || '演示视频')}</button>`).join('')}
      ${work.images.length ? `<button aria-controls="gallery-panel" aria-pressed="false">${icon('LayoutGrid', 15)}${escape(work.galleryLabel || '渲染图集')} <span>${work.images.length}</span></button>` : ''}
    </div>
    <div id="movie-panel"></div>
    <div id="gallery-panel" hidden></div>`;
    const movie = $('#movie-panel', media);
    const gallery = $('#gallery-panel', media);
    const buttons = $$('.media-switch button', media);
    let resume = false, active = 0;
    showMovie(work);

    // 切到图集时保留进度。只有选择另一段视频才释放旧资源。
    function selectPanel(button) {
      if (button.getAttribute('aria-pressed') === 'true') return;
      const viewImages = button.getAttribute('aria-controls') === gallery.id;
      const video = $('video', movie);
      if (viewImages) {
        if (video) {
          resume = !video.paused || (video.autoplay && !video.played.length);
          video.autoplay = false;
          video.pause();
        }
        if ($('iframe', movie)) movie.replaceChildren();
        if (!gallery.childElementCount) showGallery(work, gallery);
      }
      movie.hidden = viewImages;
      gallery.hidden = !viewImages;
      buttons.forEach(btn => btn.setAttribute('aria-pressed', String(btn === button)));
      if (!viewImages) {
        const next = Number(button.dataset.clip);
        if (active !== next) {
          releaseVideo();
          active = next;
          showMovie(clips[active]);
          const duration = $('[data-duration]', detail);
          if (duration) duration.textContent = clips[active].duration || '';
        } else if (!movie.childElementCount) showMovie(clips[active], true);
        else if (resume && video) video.play().catch(() => { /* 保留原生播放控件。 */ });
      }
    }
    buttons.forEach(btn => btn.addEventListener('click', () => selectPanel(btn)));
  }
  function showGallery(work, panel = media) {
    const images = frames(work);
    if (!images.length) return;
    const thumbs = images.map(({src, caption}, i) =>
      `<button data-frame="${i}" aria-label="查看图片 ${i + 1} ${escape(caption)}"><img src="${escape(src)}" alt=""></button>`);
    const captioned = images.some(item => item.caption);
    panel.innerHTML = `<button class="zoom-image" aria-label="查看大图"><img alt=""><span class="cover-label"></span>${icon('Maximize2', 18)}</button>
      <div class="gallery-picker">
        ${captioned ? '<div class="frame-caption" aria-live="polite"><strong></strong><span></span></div>' : ''}
        ${images.length > 1 ? `<div class="thumbs">${thumbs.join('')}</div>` : ''}
      </div>`;
    setFrame(0);
  }
  function setFrame(index) {
    const images = frames(current);
    imageIndex = wrap(index, images.length);
    const {src, caption} = images[imageIndex];
    const position = `${imageIndex + 1} / ${images.length}`;
    function displayFrame(container) {
      const image = $('img', container);
      image.src = src;
      image.alt = caption || current.title + ' ' + (imageIndex + 1);
      $('.cover-label', container).textContent = src === current.cover ? current.coverLabel || '' : '';
    }
    displayFrame($('.zoom-image', media));
    const label = $('.frame-caption', media);
    if (label) {
      $('strong', label).textContent = caption || '';
      $('span', label).textContent = position;
    }
    $$('[data-frame]', media).forEach(btn => {
      btn.setAttribute('aria-pressed', String(Number(btn.dataset.frame) === imageIndex));
    });
    if (lightbox.open) {
      displayFrame(lightbox);
      const original = $('.original-image', lightbox);
      original.hidden = !current.gallery?.length;
      if (!original.hidden) original.href = images[imageIndex].original || src;
      else original.removeAttribute('href');
      $('.pager', lightbox).hidden = images.length < 2;
      $('.pager span', lightbox).textContent = caption ? `${caption}　${position}` : position;
    }
  }

  function showDetail(work) {
    current = work;
    clearMedia();
    showMedia(work);
    const paragraphs = [work.description, ...(work.content || '').split(/\n\s*\n/)]
      .filter(Boolean).map(t => `<p>${escape(t)}</p>`).join('');
    const stack = work.tools.length ? `<div class="tools"><strong>${technical.has(work.category) ? '技术栈' : '创作工具'}</strong>${chips(work.tools)}</div>` : '';
    $('.detail-content', detail).innerHTML = `
      <div class="detail-meta">
        <span>${labels.get(work.category)}</span>
        ${work.date ? `<time datetime="${escape(work.date)}">${escape(work.date.replaceAll('-', '.'))}</time>` : ''}
        ${work.duration ? `<time data-duration>${escape(work.duration)}</time>` : ''}
        <button class="share" aria-live="polite">${icon('Link2')}复制链接</button>
      </div>
      <h2 id="detail-title">${escape(work.title)}</h2>
      ${paragraphs}
      ${work.credits.length ? `<div class="project-links">${externalLinks(work.credits)}</div>` : ''}
      ${stack}
      ${work.links.length ? `<div class="project-links">${externalLinks(work.links)}</div>` : ''}`;
    $('.detail-scroll', detail).scrollTop = 0;
    const index = selection.indexOf(work);
    $('.pager span', detail).textContent = `${two(index + 1)} / ${two(selection.length)}`;
    $$('[data-step]', detail).forEach(btn => { btn.disabled = selection.length < 2; });
    if (!detail.open) detail.showModal();
  }
  function openWork(work, fromFeatured) {
    selection = fromFeatured ? highlights : visible;
    history.pushState({ workOverlay: true, fromFeatured }, '', workHash(work));
    showDetail(work);
  }
  function stepDetail(direction) {
    if (selection.length < 2) return;
    const next = selection[wrap(selection.indexOf(current) + direction, selection.length)];
    history.replaceState(history.state, '', workHash(next));
    showDetail(next);
  }
  function dismissDetail() {
    if (lightbox.open) lightbox.close();
    detail.close();
    clearMedia();
    current = null;
  }
  function closeDetail() {
    if (history.state?.workOverlay) {
      history.back();
    } else {
      // 直接访问分享地址时，不退回访问者的上一个网站。
      dismissDetail();
      history.replaceState(null, '', category === 'all' ? location.pathname + location.search : '#works');
      if (category !== 'all') scrollToSection(workSection);
    }
  }

  function restoreLocation() {
    const next = categoryFromURL();
    if (category !== next) {
      category = next;
      renderResults();
    }
    const work = linkedWork();
    if (!work && current) dismissDetail();
    if (work && work !== current) {
      if (lightbox.open) lightbox.close();
      const list = history.state?.fromFeatured ? highlights : visible;
      selection = list.includes(work) ? list : works;
      showDetail(work);
    }
  }
  async function copyShareURL(button) {
    const href = location.href;
    try {
      await navigator.clipboard.writeText(href);
      button.innerHTML = icon('Check') + '已复制';
      setTimeout(() => { button.innerHTML = icon('Link2') + '复制链接'; }, 1800);
    } catch {
      const input = document.createElement('input');
      input.setAttribute('aria-label', '作品链接');
      input.readOnly = true;
      input.value = href;
      button.replaceWith(input);
      input.select();
    }
  }

  function bindDialogs() {
    $$('[data-contact]').forEach(btn => btn.addEventListener('click', () => $('#contacts').showModal()));
    $$('dialog').forEach(dialog => {
      const close = () => dialog === detail ? closeDetail() : dialog.close();
      const step = direction => {
        if (dialog === detail) stepDetail(direction);
        if (dialog === lightbox) setFrame(imageIndex + direction);
      };
      dialog.addEventListener('cancel', e => {
        e.preventDefault();
        close();
      });
      dialog.addEventListener('click', e => {
        if (e.target === dialog || e.target.closest('[data-close], .lightbox img')) return close();
        const arrow = e.target.closest('[data-step]');
        if (arrow) step(Number(arrow.dataset.step));
      });
      dialog.addEventListener('keydown', e => {
        if (e.target.closest('video, input') || !['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
        e.preventDefault();
        const direction = e.key === 'ArrowRight' ? 1 : -1;
        if (e.target.closest('.media-switch')) {
          const buttons = $$('.media-switch button', media);
          const button = buttons[wrap(buttons.indexOf(e.target.closest('button')) + direction, buttons.length)];
          button.focus();
          button.click();
        } else if (e.target.closest('#gallery-panel')) {
          setFrame(imageIndex + direction);
          if (e.target.closest('[data-frame]')) $('[data-frame][aria-pressed=true]', media).focus();
        } else step(direction);
      });
    });
    detail.addEventListener('click', e => {
      const thumb = e.target.closest('[data-frame]');
      if (thumb) setFrame(Number(thumb.dataset.frame));
      if (e.target.closest('.zoom-image')) {
        lightbox.showModal();
        setFrame(imageIndex);
      }
      if (e.target.closest('[data-embed]')) showMovie(current, true);
      const share = e.target.closest('.share');
      if (share) copyShareURL(share);
    });
  }

  const navLinks = $$('nav a');
  const header = $('.topbar');
  const about = $('#about');
  const backTop = $('.back-top');
  function updateNavigation() {
    const end = scrollY + innerHeight >= document.documentElement.scrollHeight - 3;
    const worksTop = workSection.getBoundingClientRect().top;
    const atAbout = about.getBoundingClientRect().top < 150 ||
      (end && (worksTop < header.offsetHeight - 2 || location.hash === '#about'));
    const anchor = atAbout ? '#about' : worksTop < 155 || end ? '#works' : '#top';
    for (const a of navLinks) {
      if (a.hash === anchor) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    }
    backTop.hidden = scrollY <= 700;
  }

  function bindPage() {
    $('#theme').addEventListener('click', () => {
      applyTheme(document.documentElement.dataset.theme !== 'light');
      save(keys.theme, document.documentElement.dataset.theme);
    });
    tabs.forEach(btn => btn.addEventListener('click', () => chooseCategory(btn.dataset.filter)));
    $$('[data-view]').forEach(btn => btn.addEventListener('click', () => {
      renderView(btn.dataset.view);
      save(keys.view, btn.dataset.view);
    }));
    $('#skip-featured').addEventListener('click', () => {
      scrollToSection(toolbar);
      tabs[0].focus({ preventScroll: true });
    });
    search.addEventListener('input', runSearch);
    $('#search-clear').addEventListener('click', () => {
      search.value = '';
      runSearch();
      search.focus({preventScroll: true});
    });
    $('#reset').addEventListener('click', () => {
      search.value = '';
      chooseCategory('all');
      const target = featured.hidden ? tabs[0] : $('#skip-featured');
      target.focus({preventScroll: true});
    });
    workSection.addEventListener('click', e => {
      const button = e.target.closest('[data-open]');
      if (button) openWork(workById.get(button.dataset.open), featured.contains(button));
    });
    document.addEventListener('keydown', e => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.isComposing || $('dialog[open]')) return;
      if (e.target === search) {
        if (e.key === 'Escape') {
          e.preventDefault();
          search.value = '';
          runSearch();
          search.blur();
        }
      } else if (e.key === '/') {
        e.preventDefault();
        search.focus({preventScroll: true});
        revealSearch();
      }
    });
    window.addEventListener('scroll', updateNavigation, {passive: true});
    window.addEventListener('resize', updateNavigation);
    window.addEventListener('popstate', restoreLocation);
    window.addEventListener('hashchange', restoreLocation);
  }

  applyTheme(read(keys.theme) === 'light');
  renderProfile();
  startViewfinder();
  renderView(read(keys.view) === 'list' ? 'list' : 'grid');
  renderResults();
  bindPage();
  bindDialogs();
  restoreLocation();

  // 先完成筛选再定位，避免先显示全部作品。单件作品的分享地址优先打开详情。
  if (!current && (location.hash === '#works' || category !== 'all')) {
    requestAnimationFrame(() => scrollToSection(workSection));
  }
})();
