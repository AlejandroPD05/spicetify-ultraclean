// UltraClean: en Inicio, cada sección se pliega en un botón con su título.
// Al pulsarlo se despliega debajo; al pulsarlo otra vez se pliega. Se recuerda qué secciones estaban abiertas.
(function ultraClean() {
  const KEY = 'ultraclean.home.open';
  // Todas las secciones de Inicio menos los accesos rápidos: estanterías, anuncios y el muro de vistas previas.
  const SHORTCUTS = 'view-homeShortcutsGrid-shortcuts';
  let open = new Set();
  try {
    open = new Set(JSON.parse(localStorage.getItem(KEY) || '[]'));
  } catch {}

  const save = () => localStorage.setItem(KEY, JSON.stringify([...open]));

  const titleOf = (shelf) => {
    // El título es el h2; el texto pequeño de encima solo se añade si forma frase con él («Más como » + artista).
    const h = shelf.querySelector('h2[data-encore-id="listRowTitle"]');
    const pre = shelf.querySelector('p[data-encore-id="listRowTitle"]');
    if (!h) {
      if (shelf.dataset.shelf === 'shelf') return 'Vistas previas';
      const any = shelf.querySelector('h2');
      return ((any && any.textContent) || shelf.getAttribute('aria-label') || 'Sección').trim();
    }
    const lead = pre && /\s$/.test(pre.textContent) ? pre.textContent : '';
    return (lead + h.textContent).trim();
  };

  function sync() {
    const content = document.querySelector('.main-gridContainer-homepageContent');
    if (!content) return;
    const shelves = [...content.querySelectorAll(':scope > section')].filter((s) => !s.classList.contains(SHORTCUTS));
    if (!shelves.length) return;

    let bar = content.querySelector(':scope > .uc-shelfbar');
    const titles = shelves.map(titleOf);
    const key = titles.join('\n');

    if (!bar || bar.dataset.key !== key) {
      if (bar) bar.remove();
      bar = document.createElement('div');
      bar.className = 'uc-shelfbar';
      bar.dataset.key = key;
      bar.setAttribute('role', 'group');
      bar.setAttribute('aria-label', 'Secciones de Inicio');
      titles.forEach((title) => {
        if (!title) return;
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'uc-shelfbar__button';
        b.textContent = title;
        b.dataset.title = title;
        b.addEventListener('click', () => {
          open.has(title) ? open.delete(title) : open.add(title);
          save();
          sync();
        });
        bar.appendChild(b);
      });
      const shortcuts = content.querySelector(':scope > .view-homeShortcutsGrid-shortcuts');
      if (shortcuts) shortcuts.after(bar);
      else content.prepend(bar);
    }

    shelves.forEach((shelf, i) => {
      const isOpen = open.has(titles[i]);
      if (isOpen) shelf.setAttribute('data-uc-open', '');
      else shelf.removeAttribute('data-uc-open');
    });
    bar.querySelectorAll('.uc-shelfbar__button').forEach((b) => {
      b.setAttribute('aria-pressed', String(open.has(b.dataset.title)));
    });

    fit(content, bar, titles.some((t) => open.has(t)));
  }

  // Con todo plegado, los accesos rápidos crecen hasta llenar la pantalla.
  // Prueba 1, 2 y 3 filas y se queda con la que deja las tarjetas más grandes sin pasar del alto visible.
  const GAP = 12;
  const EXTRA = 64; // lo que la tarjeta mide de más sobre su portada: márgenes y dos líneas de nombre
  let watched = null;
  const ro = new ResizeObserver(() => sync());

  function fit(content, bar, anyOpen) {
    const grid = content.querySelector('.view-homeShortcutsGrid-grid');
    if (!grid) return;
    const n = grid.querySelectorAll(':scope > .view-homeShortcutsGrid-shortcut').length;
    if (anyOpen || !n) {
      if (grid.hasAttribute('data-uc-fill')) grid.removeAttribute('data-uc-fill');
      return;
    }
    // El alto disponible va del borde de arriba de las tarjetas al de abajo de la vista principal.
    const view = grid.closest('.Root__main-view') || document.documentElement;
    if (watched !== view) {
      if (watched) ro.unobserve(watched);
      ro.observe(view);
      watched = view;
    }
    const width = grid.parentElement.clientWidth;
    const height = view.getBoundingClientRect().bottom - grid.getBoundingClientRect().top - bar.offsetHeight - 56;

    let best = { size: 0, cols: n };
    for (let rows = 1; rows <= 3; rows++) {
      const cols = Math.ceil(n / rows);
      const byWidth = (width - GAP * (cols - 1)) / cols;
      const byHeight = (height - GAP * (rows - 1)) / rows - EXTRA;
      const size = Math.floor(Math.min(byWidth, byHeight));
      if (size > best.size) best = { size, cols };
    }
    const size = Math.max(140, best.size);
    const cols = `${best.cols}`;
    if (grid.style.getPropertyValue('--uc-card') !== `${size}px`) grid.style.setProperty('--uc-card', `${size}px`);
    if (grid.style.getPropertyValue('--uc-cols') !== cols) grid.style.setProperty('--uc-cols', cols);
    if (!grid.hasAttribute('data-uc-fill')) grid.setAttribute('data-uc-fill', '');
  }

  let queued = false;
  new MutationObserver(() => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      sync();
    });
  }).observe(document.documentElement, { childList: true, subtree: true });
  window.addEventListener('resize', () => sync());
  sync();
})();
