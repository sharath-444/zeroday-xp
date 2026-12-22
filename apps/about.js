// About Me: who D V Sharath Chandra is, at a glance, for recruiters.
import { h, setupRoot, iconSVG } from './projects.kit.js';
import resume from '../lib/resume-data.js';

// Original voxel portrait: a photographer holding a camera up to his face.
const PORTRAIT = [
  '.......hhhhhh.......',
  '.....hhhhhhhhhh.....',
  '....hhHHhhhhhhhhh...',
  '...hhhhhhhhhhhhhhh..',
  '...hhhsssssssssshh..',
  '...hhssssssssssssh..',
  '..fKKKKKKKKKKKKKKf..',
  '..fkkkkkllllllkkkf..',
  '..fkkkkllLLLLllkkf..',
  '..fkrkklLgLLLLlkkf..',
  '..fkkkklLLLLLLlkkf..',
  '..fkkkklLLLLLLlkkf..',
  '..fkkkkllLLLLllkkf..',
  '...kkkkkllllllkkk...',
  '....ssssssssssss....',
  '.......SssssS.......',
  '...ccccwwwwwwcccc...',
  '..ccccccwwwwcccccc..',
  '.cccccccccccccccccc.',
  'cCccccccccccccccccCc',
];
const PAL = {
  h: '#2a211c', H: '#54433a', s: '#b97a4c', S: '#94582f', f: '#c58656',
  K: '#59606d', k: '#2b2f38', l: '#9aa3b3', L: '#2f6cc4', g: '#cde8ff', r: '#e2352a',
  c: '#3a404c', C: '#272c35', w: '#f3f3f3',
};

export function drawPortrait(px = 96) {
  const dpr = Math.min(2, window.devicePixelRatio || 1) || 1;
  const c = document.createElement('canvas');
  c.width = px * dpr; c.height = px * dpr;
  c.style.width = px + 'px'; c.style.height = px + 'px';
  c.setAttribute('role', 'img');
  c.setAttribute('aria-label', 'Voxel portrait of D V Sharath Chandra');
  const g = c.getContext('2d');
  g.scale(dpr, dpr);
  // sky + hill backdrop
  const sky = g.createLinearGradient(0, 0, 0, px);
  sky.addColorStop(0, '#2f7cf0'); sky.addColorStop(.62, '#8cc3ff'); sky.addColorStop(1, '#d8edff');
  g.fillStyle = sky; g.fillRect(0, 0, px, px);
  const cell = Math.floor(px / 22);
  const cols = Math.ceil(px / cell);
  for (let x = 0; x < cols; x++) {
    const top = Math.round(px * 0.66 + Math.sin(x * 0.42 + 1.2) * cell * 1.4);
    for (let y = top; y < px; y += cell) {
      g.fillStyle = ((x + Math.floor(y / cell)) % 3 === 0) ? '#46ad35' : '#3c9d2c';
      g.fillRect(x * cell, y, cell, cell);
    }
    g.fillStyle = 'rgba(255,255,255,.22)'; g.fillRect(x * cell, top, cell, 1);
  }
  // little cloud
  g.fillStyle = 'rgba(255,255,255,.9)';
  [[2, 3, 4], [3, 2, 2], [15, 4, 4], [16, 3, 2]].forEach(([x, y, w]) => g.fillRect(x * cell, y * cell, w * cell, cell));
  // figure
  const ox = Math.round((px - 20 * cell) / 2), oy = px - 20 * cell;
  PORTRAIT.forEach((row, r) => [...row].forEach((ch, i) => {
    const col = PAL[ch]; if (!col) return;
    const x = ox + i * cell, y = oy + r * cell;
    g.fillStyle = col; g.fillRect(x, y, cell, cell);
    g.fillStyle = 'rgba(255,255,255,.16)'; g.fillRect(x, y, cell, 1);
    g.fillStyle = 'rgba(0,0,0,.14)'; g.fillRect(x, y + cell - 1, cell, 1);
  }));
  return c;
}

// small original badge icons for highlight cards
const BADGES = {
  cicd: `<svg viewBox="0 0 32 32" width="32" height="32"><defs><linearGradient id="kxab1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7db8ff"/><stop offset="1" stop-color="#1f5fd0"/></linearGradient></defs>
    <rect x="3" y="6" width="8" height="8" rx="1.5" fill="url(#kxab1)" stroke="#16449a"/><rect x="21" y="6" width="8" height="8" rx="1.5" fill="#46ad35" stroke="#2a7a20"/>
    <rect x="12" y="18" width="8" height="8" rx="1.5" fill="#f7c21e" stroke="#b38200"/>
    <path d="M11 10h10M16 14v4" stroke="#4a505c" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  net: `<svg viewBox="0 0 32 32" width="32" height="32"><defs><linearGradient id="kxab2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#64b5f6"/><stop offset="1" stop-color="#1976d2"/></linearGradient></defs>
    <path d="M16 3L5 7.5V15c0 6.8 4.7 12.6 11 14 6.3-1.4 11-7.2 11-14V7.5L16 3z" fill="url(#kxab2)" stroke="#0d47a1"/>
    <rect x="12.5" y="15" width="7" height="5.5" rx="1" fill="#fff"/><path d="M14 15v-2a2 2 0 1 1 4 0v2" fill="none" stroke="#fff" stroke-width="1.6"/></svg>`,
  drone: `<svg viewBox="0 0 32 32" width="32" height="32">
    <circle cx="8" cy="10" r="3.5" fill="#e3ebfa" stroke="#3a527a" stroke-width="1.4"/><circle cx="24" cy="10" r="3.5" fill="#e3ebfa" stroke="#3a527a" stroke-width="1.4"/>
    <circle cx="8" cy="22" r="3.5" fill="#e3ebfa" stroke="#3a527a" stroke-width="1.4"/><circle cx="24" cy="22" r="3.5" fill="#e3ebfa" stroke="#3a527a" stroke-width="1.4"/>
    <path d="M10.5 12.5L21.5 19.5M21.5 12.5L10.5 19.5" stroke="#5b616c" stroke-width="2" stroke-linecap="round"/>
    <rect x="12" y="13" width="8" height="6" rx="2" fill="#e25a2b" stroke="#8a2c0f"/></svg>`,
  edu: `<svg viewBox="0 0 32 32" width="32" height="32"><defs><linearGradient id="kxab3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd54f"/><stop offset="1" stop-color="#f59e0b"/></linearGradient></defs>
    <path d="M16 6L3 12.5 16 19l13-6.5L16 6z" fill="#2b4c7e" stroke="#162c4f"/>
    <path d="M8 15.5V22c0 2 3.6 3.8 8 3.8s8-1.8 8-3.8v-6.5" fill="none" stroke="#2b4c7e" stroke-width="2"/>
    <path d="M27 14v7" stroke="url(#kxab3)" stroke-width="2" stroke-linecap="round"/><circle cx="27" cy="22.5" r="1.8" fill="#f59e0b"/></svg>`,
};

export default {
  id: 'about',
  title: 'About Me',
  icon: 'about',
  size: [660, 590],
  minSize: [360, 320],
  single: true,
  resizable: true,
  mount(root, ctx) {
    const bag = setupRoot(root);
    const nameEl = h('h1', { class: 'ab-name', text: resume.name });
    const nickEl = h('span', { class: 'ab-nick', text: `"${resume.nickname}"` });
    const roleEl = h('p', { class: 'ab-role', text: resume.tagline.replace(/\s*\|\s*/g, ' · ') });
    const locEl = h('p', { class: 'ab-loc' }, h('span', { class: 'ab-pin', 'aria-hidden': 'true' }), h('span', { text: resume.location }));
    const bioEl = h('p', { class: 'ab-bio', text: resume.summary });

    const cards = resume.highlights.map((hl) => h('article', { class: 'ab-card' },
      h('span', { class: 'ab-badge', html: BADGES[hl.key] || '' }),
      h('div', { class: 'ab-card-text' }, h('h3', { text: hl.title }), h('p', { text: hl.text }))));

    const chips = resume.chips.map((c) => h('li', { class: 'ab-chip', text: c }));

    const btnResume = h('button', { class: 'xp-btn default', type: 'button' }, h('span', { html: iconSVG('doc', 16) }), 'Open My Resume');
    const btnProjects = h('button', { class: 'xp-btn', type: 'button' }, h('span', { html: iconSVG('folder', 16) }), 'View My Projects');
    const btnContact = h('button', { class: 'xp-btn', type: 'button' }, h('span', { html: iconSVG('mail', 16) }), 'Contact Me');
    const btnGithub = h('button', { class: 'xp-btn', type: 'button', hidden: true }, h('span', { html: iconSVG('web', 16) }), 'GitHub');
    const btnLinked = h('button', { class: 'xp-btn', type: 'button', hidden: true }, h('span', { html: iconSVG('linkedin', 16) }), 'LinkedIn');
    btnResume.addEventListener('click', () => ctx.openApp('resume'));
    btnProjects.addEventListener('click', () => ctx.openApp('projects'));
    btnContact.addEventListener('click', () => ctx.openApp('contact'));

    const avatar = h('div', { class: 'ab-avatar' });
    const photo = h('img', { src: '/data/sharath.jpeg', alt: 'D V Sharath Chandra', class: 'ab-photo' });
    photo.addEventListener('error', () => { photo.remove(); avatar.append(drawPortrait(96)); }, { once: true });
    avatar.append(photo);

    root.append(
      h('div', { class: 'ab-scroll' },
        h('header', { class: 'ab-head' },
          avatar,
          h('div', { class: 'ab-id' }, h('div', { class: 'ab-nameline' }, nameEl, nickEl), roleEl, locEl)),
        h('div', { class: 'ab-body' },
          h('section', { class: 'ab-sec' }, h('h2', { text: 'About me' }), bioEl),
          h('section', { class: 'ab-sec' }, h('h2', { text: 'Highlights' }), h('div', { class: 'ab-cards' }, cards)),
          h('section', { class: 'ab-sec' }, h('h2', { text: 'Skills' }), h('ul', { class: 'ab-chips' }, chips)))),
      h('footer', { class: 'ab-actions' }, btnResume, btnProjects, btnContact, btnGithub, btnLinked));

    let alive = true;
    ctx.site.then((site) => {
      if (!alive) return;
      const s = (site && site.settings) || {};
      if (s.displayName) nameEl.textContent = s.displayName;
      if (s.nickname) nickEl.textContent = `"${s.nickname}"`;
      if (s.role) roleEl.textContent = s.role;
      if (s.location) locEl.lastChild.textContent = s.location;
      if (s.about) bioEl.textContent = s.about;
      if (s.github) {
        btnGithub.hidden = false;
        btnGithub.addEventListener('click', () => window.open(s.github, '_blank', 'noopener'));
      }
      if (s.linkedin) {
        btnLinked.hidden = false;
        btnLinked.addEventListener('click', () => window.open(s.linkedin, '_blank', 'noopener'));
      }
    }).catch(() => {});

    return {
      unmount() { alive = false; bag.dispose(); },
      onFocus() {},
    };
  },
};
