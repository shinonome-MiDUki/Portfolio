/* =========================================================
   画面の動作
   ========================================================= */
{
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 作品一覧と PREV / NEXT の並び順（ここにない作品は末尾） */
  const ORDER = ['mizumaru', 'shellarc', 'shellarcnext', 'oxoria', 'aka', 'gn2maya', 'asr', 'jekyll', 'nudec', 'programming', 'soukyu',
    'yoake', 'fumikiri', 'psychederhythm', 'mayatools', 'speed'];
  const rank = w => (ORDER.indexOf(w.id) + 1) || ORDER.length + 1;
  WORKS.sort((a, b) => rank(a) - rank(b));

  const byId = Object.fromEntries(WORKS.map(w => [w.id, w]));

  /* ---------- Theme ---------- */
  const root = document.documentElement, themeBtn = $('#themeBtn');
  const setTheme = t => {
    root.dataset.theme = t;
    themeBtn.setAttribute('aria-label', t === 'light' ? 'ダークモードに切り替え' : 'ライトモードに切り替え');
    themeBtn.title = themeBtn.getAttribute('aria-label');
  };
  setTheme(root.dataset.theme);
  themeBtn.addEventListener('click', () => {
    const t = root.dataset.theme === 'light' ? 'dark' : 'light';
    setTheme(t);
    try { localStorage.setItem('theme', t); } catch (_) {}
  });

  /* ---------- Splash ---------- */
  const splash = $('#splash');
  const endSplash = () => {
    splash.classList.add('done'); document.body.classList.remove('locked');
    try { sessionStorage.setItem('splashSeen', '1'); } catch (_) {}
  };
  if (reduce || root.classList.contains('splash-seen')) endSplash();
  else {
    const dots = $('#splashDots');
    dots.innerHTML = Array.from({ length: 18 }, (_, i) => {
      const a = (i / 18) * Math.PI * 2, d = 70 + Math.random() * 90;
      return `<i style="--x:${Math.cos(a) * d}px;--y:${Math.sin(a) * d}px;animation-delay:${Math.random() * .25}s"></i>`;
    }).join('');
    setTimeout(endSplash, 2300);
  }

  /* ---------- Header ---------- */
  const header = $('#header');
  const onScroll = () => header.classList.toggle('scrolled', scrollY > 30 || document.body.classList.contains('detail-mode'));
  addEventListener('scroll', onScroll, { passive: true });

  const navLinks = $$('[data-nav]');
  const setActive = id => navLinks.forEach(a => a.classList.toggle('active', a.dataset.nav === id));
  const secObs = new IntersectionObserver(es => {
    if (document.body.classList.contains('detail-mode')) return;
    es.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
  }, { rootMargin: '-45% 0px -50% 0px' });
  ['top', 'about', 'skills', 'works'].forEach(id => secObs.observe(document.getElementById(id)));

  /* 下向き矢印：途中の ABOUT / SKILLS が目に入るよう、ゆっくりスクロールする */
  const DOWN_MS = 650;
  $('.hero-down a').addEventListener('click', e => {
    if (reduce || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const works = $('#works'), from = scrollY;
    const stops = ['wheel', 'touchstart', 'pointerdown', 'keydown'];
    let start, raf;
    const stop = () => {
      cancelAnimationFrame(raf);
      stops.forEach(t => removeEventListener(t, stop));
    };
    const step = now => {
      start ??= now;
      const p = Math.min((now - start) / DOWN_MS, 1);
      const k = p < .5 ? 2 * p * p : 1 - 2 * (1 - p) * (1 - p);
      /* 遅延読み込みで高さが変わるので、行き先は毎回測り直す */
      const to = works.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
      scrollTo({ top: from + (to - from) * k, behavior: 'instant' });
      if (p < 1) raf = requestAnimationFrame(step);
      else { stop(); history.pushState(null, '', '#works'); }
    };
    stops.forEach(t => addEventListener(t, stop, { passive: true }));
    raf = requestAnimationFrame(step);
  });

  /* ---------- Hero slideshow ---------- */
  /* [作品, 右半分に斜めに並べる作品（任意）] */
  const PICKS = [['mizumaru'], ['shellarc', 'shellarcnext'], ['aka'], ['soukyu'], ['psychederhythm'], ['fumikiri']]
    .map(([id, pair]) => ({ ...byId[id], pair: pair && byId[pair] }));
  const slides = $('#slides'), ind = $('#indicators');
  const name = w => w.cardTitle || w.title;
  const slideImgs = (w, lazy) => w.pair
    ? `<div class="split-inner"><img src="${A(w.hero)}" alt="" ${lazy}><img class="split-r" src="${A(w.pair.hero)}" alt="" ${lazy}>`
      + '<svg class="split-line" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><line x1="58" y1="0" x2="42" y2="100"/></svg></div>'
    : `<img src="${A(w.hero)}" alt="" ${lazy}>`;
  slides.innerHTML = PICKS.map((w, i) => `<div class="slide${w.pair ? ' split' : ''}${i ? '' : ' active'}">${slideImgs(w, i ? 'loading="lazy"' : '')}</div>`).join('');
  ind.innerHTML = PICKS.map((w, i) => `<button type="button" role="tab" aria-label="${esc(w.pair ? name(w) + ' ／ ' + name(w.pair) : name(w))}"${i ? '' : ' class="active"'}></button>`).join('');
  let cur = 0, timer;
  const heroText = $('#heroText'), heroColR = $('#heroColR');
  /* 左（suffix ''）または右（suffix '2'）の文字とボタンを埋める */
  const fill = (w, label, sfx) => {
    $('#heroLabel' + sfx).textContent = label;
    $('#heroTitle' + sfx).textContent = name(w);
    $('#heroSub' + sfx).textContent = '— ' + w.tagline;
    $('#heroTools' + sfx).innerHTML = icons(w.tools);
    $('#heroBtn' + sfx).href = '#work-' + w.id;
  };
  const paint = i => {
    const w = PICKS[i], p = w.pair, n = String(i + 1).padStart(2, '0'), total = String(PICKS.length).padStart(2, '0');
    fill(w, `PICK UP ${n}${p ? 'A' : ''} / ${total}`, '');
    heroText.classList.toggle('split', !!p);
    heroColR.hidden = !p;
    if (p) fill(p, `PICK UP ${n}B / ${total}`, '2');
  };
  const go = i => {
    if (i === cur) return;
    $$('.slide', slides)[cur].classList.remove('active'); $$('button', ind)[cur].classList.remove('active');
    cur = (i + PICKS.length) % PICKS.length;
    const s = $$('.slide', slides)[cur];
    s.classList.remove('active'); void s.offsetWidth; s.classList.add('active');
    $$('button', ind)[cur].classList.add('active');
    heroText.classList.add('out');
    setTimeout(() => { paint(cur); heroText.classList.remove('out'); }, reduce ? 0 : 450);
  };
  const auto = () => { clearInterval(timer); if (!reduce) timer = setInterval(() => go(cur + 1), 7000); };
  ind.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; go($$('button', ind).indexOf(b)); auto(); });
  $('#heroPrev').addEventListener('click', () => { go(cur - 1); auto(); });
  $('#heroNext').addEventListener('click', () => { go(cur + 1); auto(); });
  /* スマホ：横にスワイプして前後に移動（縦のスクロールは妨げない） */
  const hero = $('#top');
  let sx = null, sy = 0;
  hero.addEventListener('touchstart', e => {
    if (e.touches.length !== 1) { sx = null; return; }
    sx = e.touches[0].clientX; sy = e.touches[0].clientY;
  }, { passive: true });
  hero.addEventListener('touchend', e => {
    if (sx === null) return;
    const t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
    sx = null;
    if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    go(cur + (dx < 0 ? 1 : -1)); auto();
  }, { passive: true });
  paint(0); auto();

  /* ---------- Skills ---------- */
  const star = on => `<svg viewBox="0 0 24 24" class="${on ? 'on' : 'off'}" aria-hidden="true"><path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9z"/></svg>`;
  $('#skillGroups').innerHTML = SKILLS.map(g => `
    <div class="skill-group reveal">
      <p class="sub-label">${g.group}</p>
      <div class="skill-grid">${g.items.map(([k, lv, note]) => {
        const [src, name] = ICONS[k];
        return `<div class="skill-card"><img src="${A(src)}" alt="${name}" loading="lazy">
          <div class="skill-name">${name || '&nbsp;'}</div>
          <div class="stars" role="img" aria-label="${name} ${lv} / 5">${[1, 2, 3, 4, 5].map(n => star(n <= lv)).join('')}${note ? `<span class="note">${note}</span>` : ''}</div></div>`;
      }).join('')}</div>
    </div>`).join('');

  /* ---------- Works list ---------- */
  const TAGS = ['すべて', 'CG映像', 'CG背景', 'モデリング', 'パイプライン', 'ツール開発', 'ゲーム'];
  const filters = $('#filters'), list = $('#workList');
  filters.innerHTML = TAGS.map((t, i) => `<button type="button" data-tag="${t}"${i ? '' : ' class="active"'} aria-pressed="${!i}">${i ? '#' + t : t}</button>`).join('');
  list.innerHTML = WORKS.map(w => `
    <a class="work-card reveal" href="#work-${w.id}" data-tags="${w.tags.join(' ')}">
      <div class="bg">${w.cover ? `<img src="${A(w.cover)}" alt="" loading="lazy">` : '<div class="gen"></div>'}</div>
      <div class="txt">
        <div class="tags">${w.tags.map(t => '#' + t).join(' ')}</div>
        <h3>${w.cardTitle || w.title}</h3>
        <p>${w.tagline}</p>
      </div>
      <span class="arrow" aria-hidden="true">→</span>
    </a>`).join('');
  filters.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('button', filters).forEach(x => { x.classList.toggle('active', x === b); x.setAttribute('aria-pressed', x === b); });
    const t = b.dataset.tag;
    $$('.work-card', list).forEach(c => { c.hidden = !(t === 'すべて' || c.dataset.tags.split(' ').includes(t)); });
    try { sessionStorage.setItem('workTag', t); } catch (_) {}
  });
  try { const t = sessionStorage.getItem('workTag'); if (t && t !== 'すべて') $(`[data-tag="${t}"]`, filters)?.click(); } catch (_) {}

  /* ---------- 要点表示への組み替え ----------
     元のレイアウトはそのままに、h3 の下に要点を置き、
     各文章ブロックをその場で「冒頭の一文＋詳しく」の折りたたみにする */
  const MEDIA = 'figure, .grid, .ba, .flow, .annot, .annot-cols, .links, .labels, details.fold, .chain, .quote, .keep';
  const SHORT = 70;
  const len = nodes => nodes.reduce((n, x) => n + x.textContent.replace(/\s/g, '').length, 0);
  const isTextBlock = el => !el.matches(MEDIA) && (el.tagName === 'P' || ((el.tagName === 'UL' || el.tagName === 'OL') && !el.querySelector(MEDIA)));
  const teaser = nodes => {
    const f = nodes[0];
    if (f.tagName !== 'P') {
      const st = [...f.querySelectorAll(':scope > li > strong')].map(x => x.textContent.trim());
      if (st.length) return st.join(' ／ ');
    }
    let t = (f.tagName === 'P' ? f : (f.querySelector('li') || f)).textContent.trim().replace(/\s+/g, ' ');
    const i = t.indexOf('。');
    if (i > 0 && i < 60) return t.slice(0, i + 1);
    return t.length > 46 ? t.slice(0, 46) + '…' : t;
  };
  const makeFold = (nodes, label) => {
    const d = document.createElement('details'); d.className = 'fold more';
    d.innerHTML = `<summary><span class="tz">${esc(label)}</span><span class="rd">詳しく</span></summary><div class="fold-body"></div>`;
    nodes[0].before(d);
    nodes.forEach(n => d.lastElementChild.appendChild(n));
  };
  function foldLi(li) {
    const lead = li.firstElementChild && li.firstElementChild.tagName === 'STRONG' ? li.firstElementChild : null;
    const rest = [...li.childNodes].filter(n => n !== lead && !(n.nodeType === 1 && n.matches(MEDIA)));
    const wrap = document.createElement('span');
    rest.forEach(n => wrap.appendChild(n));
    const t = wrap.textContent.replace(/^[\s\-–—]+/, '').trim();
    if (t.replace(/\s/g, '').length <= SHORT) { lead ? lead.after(...wrap.childNodes) : li.prepend(...wrap.childNodes); return; }
    const d = document.createElement('details'); d.className = 'fold more inline';
    d.innerHTML = `<summary><span class="tz">${esc(t.length > 40 ? t.slice(0, 40) + '…' : t)}</span><span class="rd">詳しく</span></summary><div class="fold-body"></div>`;
    d.lastElementChild.append(...wrap.childNodes);
    lead ? lead.after(d) : li.prepend(d);
  }
  function processContainer(c) {
    let group = [];
    const flush = () => { if (group.length && len(group) > SHORT) makeFold(group, teaser(group)); group = []; };
    for (const el of [...c.children]) {
      if (isTextBlock(el)) { group.push(el); continue; }
      flush();
      if (el.matches(MEDIA)) continue;
      if (el.tagName === 'UL' || el.tagName === 'OL') { el.querySelectorAll(':scope > li').forEach(foldLi); continue; }
      if (el.children.length) processContainer(el);
    }
    flush();
  }
  function compact(html, keys) {
    const tpl = document.createElement('template'); tpl.innerHTML = html;
    const root = document.createElement('div'); root.append(tpl.content);
    processContainer(root);
    const keyList = k => `<ul class="keys">${k.map(x => `<li>${x}</li>`).join('')}</ul>`;
    root.querySelectorAll(':scope > h3').forEach(h => { const k = keys[h.textContent.trim()]; if (k) h.insertAdjacentHTML('afterend', keyList(k)); });
    if (keys.intro) root.insertAdjacentHTML('afterbegin', keyList(keys.intro));
    return root.innerHTML;
  }

  /* ---------- Detail page ---------- */
  const detail = $('#detail');
  const renderDetail = w => {
    const i = WORKS.indexOf(w), prev = WORKS[(i - 1 + WORKS.length) % WORKS.length], next = WORKS[(i + 1) % WORKS.length];
    detail.innerHTML = `
      <div class="d-hero">${w.hero ? `<img src="${A(w.hero)}" alt="">` : '<div class="gen"></div>'}
        <div class="wrap">
          <a class="d-back" href="#works">← WORKS</a>
          <h1 class="d-title">${w.title}</h1>
          <p class="d-tagline">— ${w.tagline}</p>
        </div>
      </div>
      <div class="wrap">
        <div class="d-meta-bar">
          <div class="pills">${w.tags.map(t => `<span class="pill">#${t}</span>`).join('')}</div>
          ${w.tools.length ? icons(w.tools) : ''}
        </div>
        ${w.meta.length ? `<dl class="meta-list">${w.meta.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>` : ''}
        <div class="d-body">${w.compact === false ? w.body : compact(w.body, KEYS[w.id] || {})}</div>
        <div class="d-next">
          <a class="link-pill" href="#work-${prev.id}"><b>PREV</b>${prev.cardTitle || prev.title}</a>
          <a class="link-pill" href="#work-${next.id}"><b>NEXT</b>${next.cardTitle || next.title}</a>
        </div>
      </div>`;
    document.title = `${w.cardTitle || w.title}｜MiDUki Portfolio`;
  };

  /* ---------- Router（#work-xxx で詳細ページ） ---------- */
  /* 一覧を離れる時の位置を覚え、詳細から戻る時に復元する（再読み込みに備えて sessionStorage） */
  const inDetail = () => document.body.classList.contains('detail-mode');
  const isWork = h => h.startsWith('#work-') && !!byId[h.slice(6)];
  let toSection = false; // 詳細ページ内のメニューを押した時は、復元せずそのセクションへ
  // popstate はリンクでも「戻る/進む」でも、画面が切り替わる前に発生する
  addEventListener('popstate', () => {
    if (!inDetail() && isWork(location.hash)) {
      try { sessionStorage.setItem('listY', scrollY); } catch (_) {}
    }
  });
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || !inDetail() || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const h = a.getAttribute('href');
    toSection = !isWork(h) && !a.classList.contains('d-back');
  });
  const savedY = () => { try { return sessionStorage.getItem('listY'); } catch (_) { return null; } };

  const route = () => {
    const h = location.hash.slice(1);
    if (h.startsWith('work-') && byId[h.slice(5)]) {
      renderDetail(byId[h.slice(5)]);
      document.body.classList.add('detail-mode');
      setActive('works');
      scrollTo({ top: 0, behavior: 'instant' });
      observeReveal();
    } else {
      const wasDetail = inDetail();
      const y = wasDetail && !toSection ? savedY() : null;
      toSection = false;
      document.body.classList.remove('detail-mode');
      document.title = 'MiDUki Portfolio｜ヨウ ブライアン';
      if (y !== null) {
        requestAnimationFrame(() => scrollTo({ top: +y, behavior: 'instant' }));
      } else if (wasDetail || h) {
        const el = document.getElementById(h || 'top');
        requestAnimationFrame(() => el ? el.scrollIntoView({ behavior: wasDetail || reduce ? 'instant' : 'smooth' }) : scrollTo(0, 0));
      }
    }
    onScroll();
  };
  addEventListener('hashchange', route);

  /* ---------- Reveal on scroll ---------- */
  const revObs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); revObs.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  function observeReveal() { $$('.reveal:not(.in)').forEach(el => revObs.observe(el)); }
  observeReveal();

  /* ---------- Lightbox ---------- */
  const lb = $('#lightbox'), lbImg = $('#lbImg'), lbCap = $('#lbCap');
  document.addEventListener('click', e => {
    const img = e.target.closest('img[data-zoom]');
    if (!img) return;
    lbImg.src = img.currentSrc || img.src; lbImg.alt = img.alt;
    lbCap.innerHTML = img.dataset.cap || '';
    lb.classList.add('open'); document.body.classList.add('locked');
  });
  const closeLb = () => { lb.classList.remove('open'); document.body.classList.remove('locked'); };
  lb.addEventListener('click', closeLb);

  /* ---------- Contact modal ---------- */
  const modal = $('#contactModal');
  const openModal = () => { modal.classList.add('open'); document.body.classList.add('locked'); $('.modal-x', modal).focus(); };
  const closeModal = () => { modal.classList.remove('open'); document.body.classList.remove('locked'); $('#contactBtn').focus(); };
  $('#contactBtn').addEventListener('click', openModal);
  modal.addEventListener('click', e => { if (e.target === modal || e.target.closest('[data-close]')) closeModal(); });
  addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (lb.classList.contains('open')) closeLb();
    if (modal.classList.contains('open')) closeModal();
  });

  /* ---------- 図の表示切り替え（.view-toggle） ---------- */
  document.addEventListener('click', e => {
    const b = e.target.closest('.view-toggle .seg button'); if (!b) return;
    const box = b.closest('.view-toggle');
    $$('.seg button', box).forEach(x => { x.classList.toggle('active', x === b); x.setAttribute('aria-pressed', x === b); });
    $$('[data-pane]', box).forEach(p => { p.hidden = p.dataset.pane !== b.dataset.view; });
  });

  /* ---------- Copy buttons ---------- */
  document.addEventListener('click', async e => {
    const b = e.target.closest('.copy-btn'); if (!b) return;
    const txt = b.dataset.copy || b.closest('.code').querySelector('pre').innerText;
    try { await navigator.clipboard.writeText(txt); b.textContent = 'Copied'; }
    catch (_) { b.textContent = '選択してコピー'; }
    setTimeout(() => { b.textContent = 'Copy'; }, 1600);
  });

  /* 位置はこのスクリプトで管理する（ブラウザ自身の位置復元は使わない）。
     読み込み時は、#works などのセクション指定や前回の位置を引き継がず、常に一番上から表示する。
     作品の詳細ページ（#work-xxx）への直接リンクはそのまま開く */
  history.scrollRestoration = 'manual';
  if (!isWork(location.hash)) {
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    scrollTo(0, 0);
  }

  route();
}
