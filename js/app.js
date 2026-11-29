import { CATEGORIES, PROJECTS, STATUS_LABELS } from './projects.js';

const projectsBySlug = new Map(PROJECTS.map((p) => [p.slug, p]));
const projectIndexBySlug = new Map(PROJECTS.map((p, idx) => [p.slug, idx + 1]));
let activeCategory = 'all';
let lastFocusedElement = null;
let sliderController = null;
let crosshairNodes = [];

const reducedMotion = () =>
  window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = () =>
  window.matchMedia &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
  !window.matchMedia('(pointer: coarse)').matches;

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function formatNum(n) {
  return `P/${String(n).padStart(2, '0')}`;
}

function getCategoryLabel(categoryId) {
  return CATEGORIES.find((c) => c.id === categoryId)?.label || '';
}

function getStatusText(project) {
  if (project.statusLabel) return project.statusLabel;
  if (project.status && STATUS_LABELS[project.status]) return STATUS_LABELS[project.status];
  return '';
}

function getProjectCover(project) {
  return project.image || project.images?.[0]?.src || '';
}

function getProjectGallery(project) {
  const list = Array.isArray(project.images) ? [...project.images] : [];
  if (project.image && !list.some((item) => item.src === project.image)) {
    list.unshift({ src: project.image, alt: project.title });
  }
  return list;
}

function refreshCrosshairCache() {
  crosshairNodes = [...document.querySelectorAll('.crosshair')];
}

// ── Monochrome Architectural Wireframe Poster (Cards Without image) ──────────
function createPlaceholderHTML(project) {
  const { motif = 'web', code = 'APP' } = project.placeholder || {};
  const numLabel = formatNum(projectIndexBySlug.get(project.slug) || 0);
  const stackLine = project.stack.slice(0, 3).join(' / ');

  const motifs = {
    assistant: `
      <rect x="28" y="24" width="144" height="82" rx="8"/>
      <circle cx="52" cy="48" r="10"/>
      <path d="M70 42h76M70 54h52"/>
      <rect x="42" y="74" width="116" height="18" rx="6"/>
    `,
    translator: `
      <rect x="24" y="26" width="68" height="78" rx="6"/>
      <rect x="108" y="26" width="68" height="78" rx="6"/>
      <path d="M88 65h24m-6-6 6 6-6 6M36 46h40M36 58h32M120 46h40M120 58h28"/>
    `,
    messenger: `
      <rect x="24" y="22" width="44" height="86" rx="6"/>
      <rect x="74" y="22" width="102" height="86" rx="6"/>
      <rect x="86" y="36" width="56" height="14" rx="4"/>
      <rect x="106" y="58" width="58" height="14" rx="4"/>
      <rect x="86" y="82" width="78" height="14" rx="4"/>
    `,
    p2p: `
      <circle cx="48" cy="65" r="16"/>
      <circle cx="152" cy="65" r="16"/>
      <circle cx="100" cy="30" r="10" stroke-dasharray="3 3"/>
      <path d="M66 65h68M58 52l34-18m50 18-34-18" stroke-dasharray="4 4"/>
    `,
    sqworgram: `
      <rect x="34" y="24" width="132" height="82" rx="8"/>
      <path d="M58 50h84M58 66h60M58 82h72"/>
      <circle cx="152" cy="40" r="6"/>
    `,
    schedule: `
      <rect x="28" y="22" width="144" height="86" rx="6"/>
      <path d="M28 44h144M76 22v86M124 22v86"/>
      <rect x="36" y="52" width="32" height="16" rx="2"/>
      <rect x="84" y="74" width="32" height="22" rx="2"/>
      <rect x="132" y="52" width="32" height="28" rx="2"/>
    `,
    calculator: `
      <rect x="52" y="16" width="96" height="98" rx="8"/>
      <rect x="62" y="26" width="76" height="22" rx="4"/>
      <rect x="62" y="56" width="16" height="12" rx="2"/><rect x="82" y="56" width="16" height="12" rx="2"/><rect x="102" y="56" width="16" height="12" rx="2"/><rect x="122" y="56" width="16" height="12" rx="2"/>
      <rect x="62" y="73" width="16" height="12" rx="2"/><rect x="82" y="73" width="16" height="12" rx="2"/><rect x="102" y="73" width="16" height="12" rx="2"/><rect x="122" y="73" width="16" height="12" rx="2"/>
      <rect x="62" y="90" width="36" height="12" rx="2"/><rect x="102" y="90" width="36" height="12" rx="2"/>
    `,
    optigost: `
      <rect x="28" y="26" width="64" height="78" rx="6"/>
      <rect x="108" y="36" width="64" height="58" rx="6"/>
      <path d="M94 65h12M36 90l18-20 14 14 14-10v16H36z"/>
      <circle cx="50" cy="48" r="7"/>
    `,
    bgu: `
      <rect x="24" y="22" width="152" height="86" rx="6"/>
      <rect x="32" y="30" width="34" height="70" rx="4"/>
      <rect x="74" y="30" width="94" height="28" rx="4"/>
      <rect x="74" y="65" width="44" height="35" rx="4"/>
      <rect x="124" y="65" width="44" height="35" rx="4"/>
    `,
    vitaflow: `
      <rect x="66" y="16" width="68" height="98" rx="10"/>
      <path d="M76 80c8-16 16-8 24-22s16-6 24-18"/>
      <circle cx="100" cy="42" r="9"/>
    `,
    web: `
      <rect x="26" y="24" width="148" height="82" rx="6"/>
      <path d="M26 42h148M74 60l-12 12 12 12M126 60l12 12-12 12M106 56l-12 32"/>
      <circle cx="40" cy="33" r="3"/><circle cx="50" cy="33" r="3"/>
    `,
    music: `
      <rect x="32" y="54" width="8" height="22" rx="2"/>
      <rect x="48" y="38" width="8" height="54" rx="2"/>
      <rect x="64" y="26" width="8" height="78" rx="2"/>
      <rect x="80" y="44" width="8" height="42" rx="2"/>
      <rect x="96" y="20" width="8" height="90" rx="2"/>
      <rect x="112" y="36" width="8" height="58" rx="2"/>
      <rect x="128" y="48" width="8" height="34" rx="2"/>
      <rect x="144" y="30" width="8" height="70" rx="2"/>
      <rect x="160" y="52" width="8" height="26" rx="2"/>
    `,
    '3d': `
      <polygon points="100,20 150,46 150,86 100,112 50,86 50,46"/>
      <path d="M50 46l50 24 50-24M100 70v42"/>
    `,
  };

  return `
    <div class="poster">
      <div class="poster__top">
        <span class="poster__num">${escapeHtml(numLabel)}</span>
      </div>

      <div class="poster__code">${escapeHtml(code)}</div>

      <svg class="poster__svg" viewBox="0 0 200 130" aria-hidden="true">
        ${motifs[motif] || motifs.web}
      </svg>

      <div class="poster__bottom">${escapeHtml(stackLine)}</div>
    </div>
  `;
}

// ── Theme Switcher ───────────────────────────────────────────────────────────
function initThemeToggle() {
  const btn = document.getElementById('themeToggle');
  btn?.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('lonsvi-theme', next);
    } catch (_) { }
  });
}

// ── Project Counter ──────────────────────────────────────────────────────────
function updateProjectCounts() {
  document.querySelectorAll('[data-count="projects"]').forEach((el) => {
    el.textContent = String(PROJECTS.length);
  });
}

// ── Directions Accordion ─────────────────────────────────────────────────────
function renderDirections() {
  document.querySelectorAll('[data-dir-projects]').forEach((container) => {
    const slugs = container.dataset.dirProjects.split(',').map((s) => s.trim());
    container.innerHTML = slugs
      .map((slug) => {
        const p = projectsBySlug.get(slug);
        if (!p) return '';
        const stackPreview = p.stack.slice(0, 2).join(', ');
        return `
          <button type="button" class="dir-proj" data-open-project="${p.slug}">
            <span class="dir-proj__left">
              <span class="dir-proj__arrow" aria-hidden="true">→</span>
              <span>${escapeHtml(p.title)}</span>
            </span>
            <span class="dir-proj__stack">${escapeHtml(stackPreview)}</span>
          </button>
        `;
      })
      .join('');
  });
}

function initDirectionsAccordion() {
  const list = document.getElementById('directions-list');
  if (!list) return;

  const rows = [...list.querySelectorAll('.dir')];
  let hoverTimer = null;

  const setOpenRow = (targetRow, toggleIfSame = false) => {
    const isAlreadyOpen = targetRow.classList.contains('is-open');
    if (isAlreadyOpen && toggleIfSame) {
      targetRow.classList.remove('is-open');
      targetRow.querySelector('.dir__head')?.setAttribute('aria-expanded', 'false');
      return;
    }
    rows.forEach((row) => {
      const open = row === targetRow;
      row.classList.toggle('is-open', open);
      row.querySelector('.dir__head')?.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  };

  list.addEventListener('click', (e) => {
    const head = e.target.closest('.dir__head');
    if (!head) return;
    const row = head.closest('.dir');
    if (row) setOpenRow(row, true);
  });

  if (finePointer()) {
    rows.forEach((row) => {
      row.addEventListener('pointerenter', () => {
        clearTimeout(hoverTimer);
        hoverTimer = setTimeout(() => setOpenRow(row, false), 120);
      });
    });
    list.addEventListener('pointerleave', () => {
      clearTimeout(hoverTimer);
    });
  }
}

// ── Sliding Pill Filters ─────────────────────────────────────────────────────
function renderFilters() {
  const bar = document.getElementById('filterBar');
  if (!bar) return;

  const counts = { all: PROJECTS.length };
  for (const p of PROJECTS) {
    counts[p.category] = (counts[p.category] || 0) + 1;
  }

  const buttonsHtml = CATEGORIES.map((cat) => {
    const selected = cat.id === activeCategory;
    return `
      <button
        type="button"
        class="filter-btn"
        role="tab"
        aria-selected="${selected ? 'true' : 'false'}"
        data-category="${cat.id}"
      >
        <span>${escapeHtml(cat.label)}</span>
        <span class="filter-btn__count">${counts[cat.id] || 0}</span>
      </button>
    `;
  }).join('');

  bar.insertAdjacentHTML('beforeend', buttonsHtml);

  bar.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    const cat = btn.dataset.category;
    if (cat === activeCategory) return;
    activeCategory = cat;

    bar.querySelectorAll('.filter-btn').forEach((el) => {
      el.setAttribute('aria-selected', el.dataset.category === cat ? 'true' : 'false');
    });
    positionFilterThumb();

    if (window.innerWidth <= 680) {
      btn.scrollIntoView({ inline: 'center', block: 'nearest', behavior: reducedMotion() ? 'auto' : 'smooth' });
    }

    switchProjectsGrid();
  });

  requestAnimationFrame(positionFilterThumb);
  window.addEventListener('resize', positionFilterThumb);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(positionFilterThumb);
  }
}

function positionFilterThumb() {
  const bar = document.getElementById('filterBar');
  const thumb = document.getElementById('filterThumb');
  const activeBtn = bar?.querySelector('.filter-btn[aria-selected="true"]');
  if (!bar || !thumb || !activeBtn) return;

  const width = activeBtn.getBoundingClientRect().width;
  thumb.style.width = `${width}px`;
  thumb.style.transform = `translateX(${activeBtn.offsetLeft}px)`;
}

function switchProjectsGrid() {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;

  if (reducedMotion()) {
    renderProjects(false);
    return;
  }

  const cards = grid.querySelectorAll('.work');
  if (!cards.length) {
    renderProjects(true);
    return;
  }

  cards.forEach((c) => c.classList.add('is-leaving'));
  setTimeout(() => {
    renderProjects(true);
  }, 180);
}

// ── Startups Grid (Unified 16/10 Media Zone + Flagships) ─────────────────────
function renderProjects(animate = true) {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;

  const list =
    activeCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  grid.innerHTML = list
    .map((p, idx) => {
      const numLabel = formatNum(projectIndexBySlug.get(p.slug) || idx + 1);
      const cover = getProjectCover(p);
      const statusText = getStatusText(p);

      const isFeatured = Boolean(p.featured) && activeCategory === 'all';
      const classes = ['work'];
      if (isFeatured) classes.push('work--featured');
      if (animate && !reducedMotion()) classes.push('is-entering');

      const innerMedia = cover
        ? `<img src="./${escapeHtml(cover)}" alt="${escapeHtml(p.title)}" loading="lazy" decoding="async" />`
        : createPlaceholderHTML(p);

      const statusHtml = statusText
        ? `<span class="work__status"><span class="work__status-dot" aria-hidden="true"></span>${escapeHtml(statusText)}</span>`
        : '';

      const visibleStack = p.stack.slice(0, 4);
      const extraCount = p.stack.length - visibleStack.length;
      const stackText =
        visibleStack.join(' · ') + (extraCount > 0 ? ` · +${extraCount}` : '');

      const linkBadge = p.links?.github
        ? '<span class="work__ext">GitHub ↗</span>'
        : p.links?.demo
          ? '<span class="work__ext">Demo ↗</span>'
          : '';

      return `
        <button type="button" class="${classes.join(' ')}" style="--i: ${idx}" data-open-project="${p.slug}" data-spotlight>
          <div class="work__media">
            <span class="crosshair crosshair--tl" aria-hidden="true">+</span>
            <span class="crosshair crosshair--tr" aria-hidden="true">+</span>
            <span class="crosshair crosshair--bl" aria-hidden="true">+</span>
            <span class="crosshair crosshair--br" aria-hidden="true">+</span>
            ${innerMedia}
            ${statusHtml}
          </div>
          <div class="work__body">
            <div class="work__meta">
              <span>${escapeHtml(numLabel)} — ${escapeHtml(getCategoryLabel(p.category))}</span>
              ${linkBadge}
            </div>
            <h3 class="work__title">${escapeHtml(p.title)}</h3>
            <p class="work__summary">${escapeHtml(p.summary)}</p>
            <div class="work__stack">${escapeHtml(stackText)}</div>
          </div>
        </button>
      `;
    })
    .join('');

  refreshCrosshairCache();
}

// ── Case Study Modal (<dialog>) ──────────────────────────────────────────────
function openProjectModal(slug, updateHash = true) {
  const project = projectsBySlug.get(slug);
  const modal = document.getElementById('projectModal');
  if (!project || !modal) return;

  lastFocusedElement = document.activeElement;
  modal.classList.remove('is-closing');

  const numLabel = formatNum(projectIndexBySlug.get(project.slug) || 0);
  const statusText = getStatusText(project);
  const badges = [`<span>${escapeHtml(numLabel)} — ${escapeHtml(getCategoryLabel(project.category))}</span>`];
  if (statusText) {
    badges.push(
      `<span class="modal__status"><span class="modal__status-dot" aria-hidden="true"></span>${escapeHtml(statusText)}</span>`
    );
  }
  document.getElementById('modalBadges').innerHTML = badges.join('');

  document.getElementById('modalTitle').textContent = project.title;
  const subEl = document.getElementById('modalSubtitle');
  subEl.textContent = project.subtitle || '';
  subEl.hidden = !project.subtitle;

  const gallery = getProjectGallery(project);
  const mediaEl = document.getElementById('modalMedia');
  sliderController = null;

  if (gallery.length > 0) {
    mediaEl.hidden = false;
    const multi = gallery.length > 1;
    mediaEl.innerHTML = `
      <div class="slider" data-slider>
        <div class="slider__stage">
          <span class="crosshair crosshair--tl" aria-hidden="true">+</span>
          <span class="crosshair crosshair--tr" aria-hidden="true">+</span>
          <span class="crosshair crosshair--bl" aria-hidden="true">+</span>
          <span class="crosshair crosshair--br" aria-hidden="true">+</span>

          ${multi
        ? `<button type="button" class="slider__nav slider__nav--prev glass" data-slider-prev aria-label="Предыдущее изображение">
                  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12.5 5l-5 5 5 5"/></svg>
                </button>
                <button type="button" class="slider__nav slider__nav--next glass" data-slider-next aria-label="Следующее изображение">
                  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.5 5l5 5-5 5"/></svg>
                </button>`
        : ''
      }

          <div class="slider__track" data-slider-track>
            ${gallery
        .map(
          (img) => `
                <div class="slider__slide">
                  <img src="./${escapeHtml(img.src)}" alt="${escapeHtml(img.alt || project.title)}" loading="eager" decoding="async" />
                </div>`
        )
        .join('')}
          </div>
        </div>

        <div class="slider__bar">
          <span class="slider__caption" data-slider-caption>${escapeHtml(gallery[0].alt || project.title)}</span>
          <div class="slider__controls">
            ${multi
        ? `<div class="slider__dots" role="group" aria-label="Выбор слайда">
                    ${gallery
          .map(
            (_, idx) =>
              `<button type="button" class="slider__dot" data-slider-dot="${idx}" aria-label="Слайд ${idx + 1}" aria-current="${idx === 0 ? 'true' : 'false'}"></button>`
          )
          .join('')}
                  </div>`
        : ''
      }
            <span class="slider__counter" data-slider-counter>01 / ${String(gallery.length).padStart(2, '0')}</span>
          </div>
        </div>
      </div>
    `;
    sliderController = initModalSlider(mediaEl.querySelector('[data-slider]'), gallery, project.title);
  } else {
    mediaEl.innerHTML = '';
    mediaEl.hidden = true;
  }

  const summaryEl = document.getElementById('modalSummary');
  summaryEl.textContent = project.summary || '';
  summaryEl.hidden = !project.summary;

  // Case blocks: Проблема → Что сделал → Моя роль → Результат (skip empty blocks)
  const sections = [];
  if (project.problem && project.problem.trim()) {
    sections.push({ title: 'Проблема', html: `<p>${escapeHtml(project.problem)}</p>` });
  }
  if (project.solution && project.solution.trim()) {
    sections.push({ title: 'Что сделал', html: `<p>${escapeHtml(project.solution)}</p>` });
  }
  if (project.role && project.role.trim()) {
    sections.push({ title: 'Моя роль', html: `<p>${escapeHtml(project.role)}</p>` });
  }
  if (Array.isArray(project.results) && project.results.length > 0) {
    const items = project.results
      .filter((r) => r && String(r).trim())
      .map(
        (r, i) => `
          <li>
            <span class="modal__result-tag">R/${String(i + 1).padStart(2, '0')}</span>
            <span>${escapeHtml(r)}</span>
          </li>`
      )
      .join('');
    if (items) {
      sections.push({ title: 'Результат', html: `<ul class="modal__results">${items}</ul>` });
    }
  }

  const sectionsEl = document.getElementById('modalSections');
  sectionsEl.innerHTML = sections
    .map(
      (sec, idx) => `
        <section class="modal__section">
          <h3>${String(idx + 1).padStart(2, '0')} // ${escapeHtml(sec.title)}</h3>
          ${sec.html}
        </section>`
    )
    .join('');
  sectionsEl.hidden = sections.length === 0;

  document.getElementById('modalStack').innerHTML = (project.stack || [])
    .map((s) => `<li>${escapeHtml(s)}</li>`)
    .join('');

  const links = [];
  if (project.links?.github) {
    links.push(
      `<a class="modal__link-text" href="${escapeHtml(project.links.github)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>`
    );
  }
  if (project.links?.demo) {
    links.push(
      `<a class="btn btn--primary" href="${escapeHtml(project.links.demo)}" data-spotlight><span>Открыть демо ↗</span></a>`
    );
  }
  const linksEl = document.getElementById('modalLinks');
  const linksRow = document.getElementById('modalLinksRow');
  linksEl.innerHTML = links.join('');
  if (linksRow) {
    linksRow.hidden = links.length === 0;
  }

  if (updateHash) {
    history.replaceState(null, '', `#project=${encodeURIComponent(project.slug)}`);
  }

  document.documentElement.style.overflow = 'hidden';
  if (!modal.open) {
    modal.showModal();
  }
  refreshCrosshairCache();
  document.getElementById('modalClose')?.focus();
}

function initModalSlider(root, images, fallbackTitle) {
  if (!root || !images.length) return null;
  const track = root.querySelector('[data-slider-track]');
  const slides = [...root.querySelectorAll('.slider__slide')];
  const caption = root.querySelector('[data-slider-caption]');
  const counter = root.querySelector('[data-slider-counter]');
  const dots = [...root.querySelectorAll('[data-slider-dot]')];
  let index = 0;
  let touchStartX = 0;

  const totalStr = String(images.length).padStart(2, '0');

  const go = (nextIndex) => {
    index = (nextIndex + images.length) % images.length;
    if (track) track.style.transform = `translateX(-${index * 100}%)`;
    if (caption) caption.textContent = images[index].alt || fallbackTitle;
    if (counter) counter.textContent = `${String(index + 1).padStart(2, '0')} / ${totalStr}`;
    slides.forEach((slide, i) => slide.classList.toggle('is-active', i === index));
    dots.forEach((dot, i) => dot.setAttribute('aria-current', i === index ? 'true' : 'false'));
  };

  go(0);

  root.querySelector('[data-slider-prev]')?.addEventListener('click', () => go(index - 1));
  root.querySelector('[data-slider-next]')?.addEventListener('click', () => go(index + 1));
  dots.forEach((dot) => {
    dot.addEventListener('click', () => go(Number(dot.dataset.sliderDot)));
  });

  const stage = root.querySelector('.slider__stage');
  stage?.addEventListener(
    'touchstart',
    (e) => {
      touchStartX = e.changedTouches[0]?.clientX || 0;
    },
    { passive: true }
  );
  stage?.addEventListener(
    'touchend',
    (e) => {
      const dx = (e.changedTouches[0]?.clientX || 0) - touchStartX;
      if (Math.abs(dx) > 40) go(dx < 0 ? index + 1 : index - 1);
    },
    { passive: true }
  );

  return {
    next: () => go(index + 1),
    prev: () => go(index - 1),
  };
}

function closeModalAnimated(modal) {
  if (!modal.open || modal.classList.contains('is-closing')) return;
  if (reducedMotion()) {
    modal.close();
    return;
  }
  modal.classList.add('is-closing');
  modal.addEventListener(
    'animationend',
    () => {
      modal.classList.remove('is-closing');
      if (modal.open) modal.close();
    },
    { once: true }
  );
}

function initModal() {
  const modal = document.getElementById('projectModal');
  const closeBtn = document.getElementById('modalClose');
  if (!modal) return;

  const onClose = () => {
    document.documentElement.style.overflow = '';
    refreshCrosshairCache();
    if (location.hash.startsWith('#project=')) {
      history.replaceState(null, '', location.pathname + location.search);
    }
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  };

  closeBtn?.addEventListener('click', () => closeModalAnimated(modal));

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModalAnimated(modal);
  });

  modal.addEventListener('cancel', (e) => {
    e.preventDefault();
    closeModalAnimated(modal);
  });

  modal.addEventListener('close', onClose);

  document.addEventListener('keydown', (e) => {
    if (!modal.open || !sliderController) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      sliderController.next();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      sliderController.prev();
    }
  });

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-project]');
    if (!trigger) return;
    openProjectModal(trigger.dataset.openProject);
  });

  if (location.hash.startsWith('#project=')) {
    const slug = decodeURIComponent(location.hash.slice('#project='.length));
    if (projectsBySlug.has(slug)) {
      openProjectModal(slug, false);
    }
  }
}

// ── Single Global Cursor FX (Grid ::after Flashlight + Crosshairs + Card Glow) ─
function initCursorFX() {
  if (!finePointer() || reducedMotion()) return;

  const pageGrid = document.getElementById('pageGrid');
  if (!pageGrid) return;

  const CROSSHAIR_RADIUS = 140;
  let rafId = null;
  let cursorInside = false;
  let lastClientX = -400;
  let lastClientY = -400;
  let lastTarget = null;
  let activeCrosshairs = new Set();

  const clearCrosshairs = () => {
    for (const el of activeCrosshairs) {
      el.style.setProperty('--prox', '0');
      el.classList.remove('is-near');
    }
    activeCrosshairs.clear();
  };

  const updateFrame = () => {
    rafId = null;
    if (!cursorInside) return;

    // 1. Coordinates relative to #pageGrid container (non-fixed, stays locked on scroll)
    const gridRect = pageGrid.getBoundingClientRect();
    const gx = lastClientX - gridRect.left;
    const gy = lastClientY - gridRect.top;
    pageGrid.style.setProperty('--mx', `${gx}px`);
    pageGrid.style.setProperty('--my', `${gy}px`);
    if (!pageGrid.classList.contains('has-cursor')) {
      pageGrid.classList.add('has-cursor');
    }

    // 2. Local coordinates for hovered card / control border glow
    const elUnder = lastTarget || document.elementFromPoint(lastClientX, lastClientY);
    const spot = elUnder?.closest?.('[data-spotlight]');
    if (spot) {
      const rect = spot.getBoundingClientRect();
      spot.style.setProperty('--mx', `${lastClientX - rect.left}px`);
      spot.style.setProperty('--my', `${lastClientY - rect.top}px`);
    }

    // 3. Crosshair "+" proximity in #pageGrid coordinate space (radius ~140px)
    const nextActive = new Set();
    const vh = window.innerHeight;
    for (let i = 0; i < crosshairNodes.length; i++) {
      const el = crosshairNodes[i];
      const rect = el.getBoundingClientRect();
      if (rect.bottom < -CROSSHAIR_RADIUS || rect.top > vh + CROSSHAIR_RADIUS) {
        if (activeCrosshairs.has(el)) {
          el.style.setProperty('--prox', '0');
          el.classList.remove('is-near');
        }
        continue;
      }
      const cx = rect.left + rect.width * 0.5 - gridRect.left;
      const cy = rect.top + rect.height * 0.5 - gridRect.top;
      const dx = gx - cx;
      const dy = gy - cy;
      const distSq = dx * dx + dy * dy;
      if (distSq < CROSSHAIR_RADIUS * CROSSHAIR_RADIUS) {
        const t = 1 - Math.sqrt(distSq) / CROSSHAIR_RADIUS;
        el.style.setProperty('--prox', t.toFixed(3));
        el.classList.add('is-near');
        nextActive.add(el);
      } else if (activeCrosshairs.has(el)) {
        el.style.setProperty('--prox', '0');
        el.classList.remove('is-near');
      }
    }
    activeCrosshairs = nextActive;
  };

  const schedule = () => {
    if (rafId === null) {
      rafId = requestAnimationFrame(updateFrame);
    }
  };

  document.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType === 'touch') return;
      cursorInside = true;
      lastClientX = e.clientX;
      lastClientY = e.clientY;
      lastTarget = e.target;
      schedule();
    },
    { passive: true }
  );

  window.addEventListener(
    'scroll',
    () => {
      if (!cursorInside) return;
      lastTarget = null;
      schedule();
    },
    { passive: true }
  );

  const handleLeave = () => {
    cursorInside = false;
    lastTarget = null;
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    pageGrid.classList.remove('has-cursor');
    clearCrosshairs();
  };

  document.documentElement.addEventListener('pointerleave', handleLeave);
  window.addEventListener('blur', handleLeave);
}

// ── Hero 3D Parallax Tilt ────────────────────────────────────────────────────
function initHeroTilt() {
  const stage = document.getElementById('heroStack');
  if (!stage || !finePointer() || reducedMotion()) return;

  stage.addEventListener('pointermove', (e) => {
    const rect = stage.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    stage.style.setProperty('--ry', `${((x - 0.5) * 10).toFixed(2)}deg`);
    stage.style.setProperty('--rx', `${(-(y - 0.5) * 8).toFixed(2)}deg`);
  });

  stage.addEventListener('pointerleave', () => {
    stage.style.setProperty('--ry', '0deg');
    stage.style.setProperty('--rx', '0deg');
  });
}

// ── Scroll Reveal (with Staggered Groups) ────────────────────────────────────
function initReveal() {
  document.querySelectorAll('[data-reveal-group]').forEach((group) => {
    let i = 0;
    group.querySelectorAll('[data-reveal]').forEach((child) => {
      child.style.setProperty('--i', String(i++));
    });
  });

  const items = document.querySelectorAll('[data-reveal]');
  if (reducedMotion() || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  items.forEach((el) => io.observe(el));
}

// ── Scroll Progress Hairline ─────────────────────────────────────────────────
function initScrollProgress() {
  const bar = document.getElementById('scrollProgress');
  if (!bar) return;

  let rafId = null;
  const update = () => {
    rafId = null;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const p = Math.min(1, Math.max(0, window.scrollY / max));
    bar.style.setProperty('--scroll-progress', p.toFixed(4));
  };

  window.addEventListener(
    'scroll',
    () => {
      if (rafId === null) rafId = requestAnimationFrame(update);
    },
    { passive: true }
  );
  window.addEventListener('resize', update, { passive: true });
  update();
}

// ── Active Navigation Link Spy & Section Hairline Draw ───────────────────────
function initSectionObservers() {
  const sections = [...document.querySelectorAll('section.section[id]')];
  const navLinks = [...document.querySelectorAll('.dock__links a[href^="#"]')];

  if (reducedMotion() || !('IntersectionObserver' in window)) {
    sections.forEach((s) => s.classList.add('is-inview'));
  } else {
    const lineObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-inview');
            lineObserver.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.06 }
    );
    sections.forEach((s) => lineObserver.observe(s));
  }

  if (!('IntersectionObserver' in window) || navLinks.length === 0) return;
  const linkById = new Map(navLinks.map((a) => [a.getAttribute('href').slice(1), a]));

  const spyObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        navLinks.forEach((a) => a.classList.remove('is-active'));
        linkById.get(entry.target.id)?.classList.add('is-active');
      }
    },
    { rootMargin: '-35% 0px -55% 0px' }
  );
  sections.forEach((s) => spyObserver.observe(s));
}

// ── Subtle Magnetic Micro-Pull (Fine Pointer Only) ───────────────────────────
function initMagnetic() {
  if (!finePointer() || reducedMotion()) return;
  document.querySelectorAll('.btn--primary, .theme-toggle').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const rect = el.getBoundingClientRect();
      const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
      const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 6;
      el.style.setProperty('--mag-x', `${Math.max(-4, Math.min(4, dx)).toFixed(2)}px`);
      el.style.setProperty('--mag-y', `${Math.max(-4, Math.min(4, dy)).toFixed(2)}px`);
    });
    el.addEventListener('pointerleave', () => {
      el.style.setProperty('--mag-x', '0px');
      el.style.setProperty('--mag-y', '0px');
    });
  });
}

// ── Boot ─────────────────────────────────────────────────────────────────────
updateProjectCounts();
initThemeToggle();
renderDirections();
initDirectionsAccordion();
renderFilters();
renderProjects(true);
initModal();
initCursorFX();
initHeroTilt();
initReveal();
initScrollProgress();
initSectionObservers();
initMagnetic();
