// Shared header/footer plus renderers for the data files in /data.
// To add a page: add one line to NAV below. Everything else is plain HTML/CSS.
(() => {
  const root = document.body.dataset.root || '';
  const page = document.body.dataset.page || '';
  const EMAIL = 'daniel@djinjones.com';
  const RESUME = 'files/resume.pdf'; // upload the PDF to /files, or set to '' to hide every resume link
  const GITHUB = 'https://github.com/djinjones';
  const NAV = [
    ['index.html', 'Home', 'home'],
    ['homelab.html', 'Homelab', 'homelab'],
    ['projects.html', 'Projects', 'projects'],
    ['about.html', 'About', 'about'],
    ['workflow.html', 'Workflow', 'workflow'],
  ];
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const fmt = d => new Date(d + 'T00:00:00').toLocaleDateString('en-US', {year:'numeric', month:'short', day:'numeric'});
  const LABEL = {running:'Running', done:'Done', progress:'In progress', considering:'Considering', planned:'Planned', idea:'Idea'};
  const chip = s => `<span class="chip ${esc(s)}">${LABEL[s] || esc(s)}</span>`;

  // Header and footer
  const header = document.getElementById('site-header');
  if (header) {
    header.outerHTML = `<header class="site-header"><div class="wrap bar">
      <a class="brand" href="${root}index.html">dj<span>i</span>njones</a>
      <button class="menu-btn" aria-expanded="false" aria-controls="nav">Menu</button>
      <nav id="nav" aria-label="Main"><ul>${NAV.map(([h, t, k]) =>
        `<li><a href="${root}${h}"${k === page ? ' aria-current="page"' : ''}>${t}</a></li>`).join('')}</ul></nav>
    </div></header>`;
    const btn = document.querySelector('.menu-btn'), nav = document.getElementById('nav');
    btn.addEventListener('click', () => btn.setAttribute('aria-expanded', nav.classList.toggle('open')));
  }
  const footer = document.getElementById('site-footer');
  if (footer) footer.outerHTML = `<footer class="site-footer"><div class="wrap">
    <span>&copy; ${new Date().getFullYear()} djinjones. Built by hand and hosted on GitHub Pages.</span>
    <span><a href="${GITHUB}">GitHub</a> &middot; <a data-resume href="#">Resume</a> &middot; <a href="mailto:${EMAIL}">${EMAIL}</a></span></div></footer>`;
  document.querySelectorAll('[data-resume]').forEach(a => RESUME ? a.setAttribute('href', root + RESUME) : a.remove());

  // Renderers: add data-render="..." to an element, optional data-limit="3"
  const lab = () => window.LAB || [], posts = () => (window.POSTS || []).slice().sort((a, b) => b.date.localeCompare(a.date)), projects = () => window.PROJECTS || [];
  const R = {
    'lab-panel': () => lab().filter(i => i.section === 'current').map(i =>
      `<li class="row"><span class="dot ${esc(i.status)}"></span><div><strong>${esc(i.name)}</strong><small>${esc(i.note)}</small></div>${chip(i.status)}</li>`).join(''),
    'roadmap': () => lab().filter(i => i.section === 'roadmap').map(i =>
      `<li class="entry">${chip(i.status)}<div><h3>${esc(i.name)}</h3><p>${esc(i.note)}</p></div></li>`).join(''),
    'posts': () => posts().map(p =>
      `<li class="entry"><time datetime="${esc(p.date)}">${fmt(p.date)}</time><div><h3><a href="${root}${esc(p.url)}">${esc(p.title)}</a></h3><p>${esc(p.summary)}</p></div></li>`).join(''),
    'projects': () => projects().map(p =>
      `<article class="card"><h3>${esc(p.title)}</h3><ul class="tags">${(p.stack || []).map(t => `<li>${esc(t)}</li>`).join('')}</ul>
      <p>${esc(p.description)}</p>${p.ai ? `<p class="ai"><strong>AI assist:</strong> ${esc(p.ai)}</p>` : ''}
      <div class="links">${(p.links || []).map(l => `<a href="${esc(l.url)}">${esc(l.label)}</a>`).join('')}</div></article>`).join(''),
  };
  document.querySelectorAll('[data-render]').forEach(el => {
    const key = el.dataset.render;
    if (!R[key]) return;
    let html;
    if (key === 'projects' && el.dataset.featured) {
      const all = window.PROJECTS;
      window.PROJECTS = all.filter(p => p.featured);
      html = R.projects();
      window.PROJECTS = all;
    } else {
      html = R[key]();
    }
    const limit = parseInt(el.dataset.limit, 10);
    if (limit) html = html.split(/(?=<li class="entry">|<article class="card">)/).slice(0, limit).join('');
    el.innerHTML = html;
  });
})();
