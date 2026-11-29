/* =========================================================
   ポートフォリオのデータ
   - 文章は PDF / Markdown の原文をそのまま使用
   - 画像は assets/ 内のファイル名で参照
   ========================================================= */

/* ---------- レイアウト用ヘルパー ---------- */
const A = f => 'assets/' + f;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fig = (f, cap = '', alt = '') =>
  `<figure class="fig"><img loading="lazy" src="${A(f)}" alt="${esc(alt || cap || '')}" data-zoom data-cap="${esc(cap)}">${cap ? `<figcaption>${cap}</figcaption>` : ''}</figure>`;
const grid = (items, cols = 2, crop = false) =>
  `<div class="grid c${cols}${crop ? ' crop' : ''}">${items.map(x => Array.isArray(x) ? fig(x[0], x[1]) : fig(x)).join('')}</div>`;
const row = (a, b, cls = '') => `<div class="row ${cls}"><div>${a}</div><div>${b}</div></div>`;
const ba = (b, a, lb = 'Before', la = 'After') =>
  `<div class="ba">${fig(b, lb)}<span class="arr" aria-hidden="true">→</span>${fig(a, la)}</div>`;
const panel = (label, inner) => `<div class="panel">${label ? `<span class="panel-label">${label}</span>` : ''}${inner}</div>`;
const fold = (title, inner, open = false) =>
  `<details class="fold"${open ? ' open' : ''}><summary>${title}</summary><div class="fold-body">${inner}</div></details>`;
const linkPill = (label, url, text) =>
  `<a class="link-pill" href="${url}" target="_blank" rel="noopener"><b>${label}</b>${text || url}</a>`;
const links = arr => `<div class="links">${arr.map(l => linkPill(...l)).join('')}</div>`;
const workLink = (id, text) => `<a class="link-pill" href="#work-${id}"><b>WORK</b>${text} →</a>`;

/* Python 風の簡易シンタックスハイライト */
function hl(src) {
  const re = /(#[^\n]*)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')|\b(def|if|elif|else|for|in|not|return|try|except|with|as|while|import|break|continue|pass|del|and|or)\b/g;
  let out = '', last = 0;
  for (const m of src.matchAll(re)) {
    out += esc(src.slice(last, m.index));
    const cls = m[1] ? 'cm' : m[2] ? 'st' : 'kw';
    out += `<span class="${cls}">${esc(m[0])}</span>`;
    last = m.index + m[0].length;
  }
  return out + esc(src.slice(last));
}
const code = (name, src) =>
  `<div class="code"><div class="code-head"><i></i><i></i><i></i><span>${name}</span><button class="copy-btn" type="button">Copy</button></div><pre><code>${hl(src.replace(/^\n/, ''))}</code></pre></div>`;

/* ---------- ツールアイコン ---------- */
const ICONS = {
  maya: ['skill-maya.png', 'Maya'], blender: ['skill-blender.png', 'Blender'], houdini: ['skill-houdini.png', 'Houdini'],
  nuke: ['skill-nuke.png', 'Nuke'], painter: ['skill-substance-3d-painter.png', 'Substance 3D Painter'],
  designer: ['skill-substance-3d-designer.png', 'Substance 3D Designer'], unreal: ['skill-unreal-engine.png', 'Unreal Engine'],
  unity: ['skill-unity.png', 'Unity'], speedtree: ['skill-speedtree.png', 'SpeedTree'], ae: ['skill-after-effects.png', 'After Effects'],
  python: ['skill-python.png', 'Python'], csharp: ['skill-csharp.png', 'C#'], cpp: ['skill-cplusplus.png', 'C++'], hlsl: ['skill-hlsl.png', 'HLSL'],
  qt: ['skill-qt.png', 'Qt (PySide6)'], git: ['skill-git.png', 'Git'], sql: ['skill-sql.png', 'SQL'], renderdoc: ['skill-renderdoc.png', 'RenderDoc'],
  tool18: ['skill-tool18.png', 'Perforce'], aws: ['skill-aws.png', 'AWS'],
  marvelous: ['pdf/icons/marvelous.png', 'Marvelous Designer'], sampler: ['pdf/icons/sampler.png', 'Substance 3D Sampler'],
  premiere: ['pdf/icons/premiere.png', 'Premiere Pro'], reaper: ['pdf/icons/reaper.png', 'REAPER'], audacity: ['pdf/icons/audacity.png', 'Audacity'],
  audition: ['pdf/icons/audition.png', 'Audition'], arnold: ['pdf/icons/arnold.png', 'Arnold'], clipstudio: ['pdf/icons/clipstudio.png', 'CLIP STUDIO PAINT'],
  vicon: ['pdf/icons/v-icon.png', '']
};
const icons = keys => `<span class="tool-icons">${keys.map(k => `<img src="${A(ICONS[k][0])}" alt="${ICONS[k][1]}" title="${ICONS[k][1]}" loading="lazy">`).join('')}</span>`;

/* ---------- スキル ---------- */
const SKILLS = [
  { group: '制作系', items: [
    ['maya', 5], ['blender', 5], ['painter', 4], ['unreal', 4], ['speedtree', 3],
    ['unity', 3], ['houdini', 3, '中心的に勉強中！！！'], ['nuke', 3], ['designer', 3, '中心的に勉強中！！！'], ['ae', 3]
  ]},
  { group: 'プログラミング言語', items: [
    ['python', 5], ['csharp', 3], ['hlsl', 3, '中心的に勉強中！！！'], ['cpp', 2, '中心的に勉強中！！！']
  ]},
  { group: '技術系', items: [
    ['qt', 4], ['git', 3], ['sql', 2], ['renderdoc', 2], ['tool18', 2], ['aws', 2]
  ]}
];

/* ---------- 作品 ---------- */
const WORKS = [];
