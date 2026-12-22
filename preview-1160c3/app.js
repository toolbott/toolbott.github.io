// Interactive behaviors for Batool Husain's Portfolio

(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  // 1. Scroll progress bar
  const progressBar = document.getElementById('scrollProgress');
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    if (progressBar) progressBar.style.width = `${pct}%`;
  }, { passive: true });

  // 2. Mobile nav drawer
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. Reveal on scroll
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
  );
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

  // 4. Interactive Android XR Form Factors Switcher
  const xrTabsEl = document.getElementById('xrTabs');
  const xrPanelEl = document.getElementById('xrPanel');
  const tagColors = ['tag-blue', 'tag-green', 'tag-purple', 'tag-yellow'];

  function renderXrFactor(factorId) {
    const item = data.xrFormFactors.find((f) => f.id === factorId) || data.xrFormFactors[0];
    if (!xrPanelEl || !item) return;

    xrTabsEl.querySelectorAll('.xr-tab').forEach((btn) => {
      btn.setAttribute('aria-selected', String(btn.dataset.id === item.id));
    });

    xrPanelEl.innerHTML = `
      <div>
        <h4>${item.title}</h4>
        <p>${item.description}</p>
      </div>
      <div class="xr-panel-meta">
        ${item.tags
          .map((tag, i) => `<span class="tag-chip ${tagColors[i % tagColors.length]}">${tag}</span>`)
          .join('')}
      </div>
    `;
  }

  if (xrTabsEl && xrPanelEl) {
    xrTabsEl.innerHTML = data.xrFormFactors
      .map(
        (f, idx) =>
          `<button type="button" class="xr-tab" role="tab" data-id="${f.id}" aria-selected="${idx === 0}">${f.label}</button>`
      )
      .join('');
    xrTabsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.xr-tab');
      if (btn) renderXrFactor(btn.dataset.id);
    });
    renderXrFactor(data.xrFormFactors[0].id);
  }

  // 5. Earlier Case Studies Shelf (Filterable + Modal Reader)
  const archiveGrid = document.getElementById('archiveGrid');
  const caseFilterBar = document.getElementById('caseFilterBar');
  let activeCaseFilter = 'All';

  function renderCaseCards(filter) {
    if (!archiveGrid) return;
    const archived = data.caseStudies.filter((c) => c.era !== 'now');
    const filtered =
      filter === 'All'
        ? archived
        : archived.filter((c) => c.category === filter);

    archiveGrid.innerHTML = filtered
      .map(
        (c) => `
        <button type="button" class="case-card" data-case-id="${c.id}" aria-label="Read ${c.title} case study">
          <div class="case-thumb">
            <img src="${c.banner}" alt="${c.title}" decoding="async" />
            <span class="case-company-pill">${c.company} · ${c.year}</span>
          </div>
          <div class="case-body">
            <h3>${c.title}</h3>
            <p>${c.summary}</p>
            <span class="case-read-more">Read case study →</span>
          </div>
        </button>
      `
      )
      .join('');
  }

  if (caseFilterBar) {
    caseFilterBar.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      activeCaseFilter = btn.dataset.filter;
      caseFilterBar.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderCaseCards(activeCaseFilter);
    });
  }
  renderCaseCards('All');

  // Case Study Modal Drawer
  const modalBackdrop = document.getElementById('caseModal');
  const modalTitleBar = document.getElementById('modalTitleBar');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');

  let modalCleanups = [];
  function clearModalCleanups() {
    modalCleanups.forEach((fn) => fn());
    modalCleanups = [];
  }

  function openCaseModal(caseId) {
    const idx = data.caseStudies.findIndex((c) => c.id === caseId);
    if (idx === -1 || !modalBackdrop) return;
    clearModalCleanups();
    const c = data.caseStudies[idx];
    const nextCase = data.caseStudies[(idx + 1) % data.caseStudies.length];
    const prevCase = data.caseStudies[(idx - 1 + data.caseStudies.length) % data.caseStudies.length];

    modalTitleBar.innerHTML = `<span class="label">Case study</span>`;

    const escAttr = (s) => String(s || '').replace(/"/g, '&quot;');

    const renderImages = (images, layout) => {
      if (!images || !images.length) return '';
      if (layout === 'carousel' && images.length > 1) {
        return `
          <div class="modal-carousel" data-carousel>
            <div class="mc-stage">
              <button type="button" class="mc-arrow mc-arrow--prev" data-mc-dir="-1" aria-label="Previous screen">
                <svg viewBox="0 0 12 14" width="12" height="14" aria-hidden="true"><path d="M8.5 1.5 2.5 7l6 5.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
              </button>
              <div class="mc-viewport">
                ${images
                  .map(
                    (im, idx) => `
                  <img class="mc-slide${idx === 0 ? ' is-active' : ''}" src="${im.src}" alt="${escAttr(im.caption)}" data-zoom="${im.src}" data-caption="${escAttr(im.caption)}" data-mc-caption="${escAttr(im.caption)}" decoding="async" />`
                  )
                  .join('')}
              </div>
              <button type="button" class="mc-arrow mc-arrow--next" data-mc-dir="1" aria-label="Next screen">
                <svg viewBox="0 0 12 14" width="12" height="14" aria-hidden="true"><path d="M3.5 1.5 9.5 7l-6 5.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
              </button>
            </div>
            <div class="mc-footer">
              <p class="mc-caption" data-mc-label>${images[0].caption || ''}</p>
              <div class="mc-dots" role="tablist" aria-label="Screens">
                ${images
                  .map(
                    (im, idx) =>
                      `<button type="button" class="mc-dot${idx === 0 ? ' is-active' : ''}" data-mc-goto="${idx}" aria-label="Screen ${idx + 1}: ${escAttr(im.caption)}"></button>`
                  )
                  .join('')}
              </div>
            </div>
          </div>`;
      }
      if (images.length === 1 || layout === 'full') {
        return images
          .map(
            (im) => `
          <figure class="modal-figure modal-figure--full">
            <img src="${im.src}" alt="${escAttr(im.caption)}" data-zoom="${im.src}" data-caption="${escAttr(im.caption)}" decoding="async" />
            ${im.caption ? `<figcaption>${im.caption}</figcaption>` : ''}
          </figure>`
          )
          .join('');
      }
      const gridCls = layout === 'quad' ? 'modal-figure-grid modal-figure-grid--quad' : 'modal-figure-grid';
      return `
        <div class="${gridCls}">
          ${images
            .map(
              (im) => `
            <figure class="modal-figure" style="margin:0">
              <img src="${im.src}" alt="${escAttr(im.caption)}" data-zoom="${im.src}" data-caption="${escAttr(im.caption)}" decoding="async" />
              ${im.caption ? `<figcaption>${im.caption}</figcaption>` : ''}
            </figure>`
            )
            .join('')}
        </div>`;
    };

    const renderSub = (sub) => {
      const h = sub.heading ? `<h4 class="modal-subhead">${sub.heading}</h4>` : '';
      const paras = (sub.paragraphs || []).map((p) => `<p>${p}</p>`).join('');
      const bullets = sub.bullets
        ? `<ul class="bullet-clean">${sub.bullets.map((b) => `<li>${b}</li>`).join('')}</ul>`
        : '';
      const imgs = renderImages(sub.images, sub.imageLayout);
      return `<div class="modal-sub">${h}${paras}${bullets}${imgs}</div>`;
    };

    const metaHtml = c.meta
      ? `<dl class="modal-meta">
          ${c.meta.client ? `<div><dt>Client</dt><dd>${c.meta.client}</dd></div>` : ''}
          ${c.meta.type ? `<div><dt>Context</dt><dd>${c.meta.type}</dd></div>` : ''}
          ${c.meta.role ? `<div><dt>My Role</dt><dd>${c.meta.role}</dd></div>` : ''}
          ${c.team ? `<div><dt>Team</dt><dd>${c.team.join(', ')}</dd></div>` : ''}
        </dl>`
      : '';

    const accentCycle = ['c-purple', 'c-blue', 'c-green'];

    const sectionsHtml = c.sections
      .map((sec, sIdx) => {
        if (sec.divider) {
          return `<div class="modal-divider"><span>${sec.divider}</span></div>`;
        }
        const accent = sec.accent || accentCycle[sIdx % accentCycle.length];
        const headingHtml = sec.step
          ? `<div class="modal-step-head">
               <span class="modal-step-num ${accent}">${sec.step}</span>
               <h3><span class="t-black">${sec.heading}</span>${sec.headingLight ? ` <span class="t-hair">${sec.headingLight}</span>` : ''}</h3>
             </div>`
          : sec.heading
          ? `<h3>${sec.heading}</h3>`
          : '';
        const lead = sec.lead ? `<p class="modal-lead">${sec.lead}</p>` : '';
        const callout = sec.callout
          ? `<div class="modal-callout modal-callout--${sec.callout.tone || 'gold'}">
               ${sec.callout.label ? `<span class="modal-callout-label">${sec.callout.label}</span>` : ''}
               <p>${sec.callout.text}</p>
             </div>`
          : '';
        const paras = (sec.paragraphs || []).map((p) => `<p>${p}</p>`).join('');
        const bullets = sec.bullets
          ? `<ul class="bullet-clean">${sec.bullets.map((b) => `<li>${b}</li>`).join('')}</ul>`
          : '';
        const pills = sec.pills
          ? `<div class="modal-pills">${sec.pills.map((pl) => `<span class="modal-pill-item">${pl}</span>`).join('')}</div>`
          : '';
        const video = sec.vimeo
          ? `<div class="video-embed" style="margin:1.1rem 0 1.35rem;border-radius:16px;overflow:hidden;border:1px solid var(--line);box-shadow:0 10px 28px rgba(20,26,58,0.08)">
               <iframe src="${sec.vimeo}" title="${escAttr(c.title)} prototype video" allow="fullscreen; picture-in-picture" allowfullscreen decoding="async"></iframe>
             </div>`
          : '';
        const splitBlocks = sec.splitBlocks
          ? `<div class="modal-splits">
              ${sec.splitBlocks
                .map(
                  (sb, bIdx) => `
                <div class="modal-split">
                  <div class="modal-split-media">
                    <img src="${sb.image}" alt="${escAttr(sb.title)}" data-zoom="${sb.image}" data-caption="${escAttr(sb.title)}" decoding="async" />
                  </div>
                  <div class="modal-split-body">
                    ${sb.kicker ? `<span class="modal-split-kicker ${bIdx % 2 === 0 ? 'c-purple' : 'c-green'}">${sb.kicker}</span>` : ''}
                    <h4>${sb.title}</h4>
                    <ul class="bullet-clean">${(sb.bullets || []).map((b) => `<li>${b}</li>`).join('')}</ul>
                  </div>
                </div>`
                )
                .join('')}
            </div>`
          : '';
        const columns = sec.columns
          ? `<div class="modal-cols">
              ${sec.columns
                .map(
                  (col, colIdx) => `
                <div class="modal-col-card modal-col-card--${col.tone || (colIdx % 2 === 0 ? 'purple' : 'green')}">
                  <h4>${col.title}</h4>
                  <ul class="bullet-clean">${(col.bullets || []).map((b) => `<li>${b}</li>`).join('')}</ul>
                </div>`
                )
                .join('')}
            </div>`
          : '';
        const highlights = sec.highlights
          ? `<div class="modal-highlights">
              ${sec.highlights
                .map(
                  (hl, hIdx) => `
                <div class="modal-hl">
                  <div class="modal-hl-head">
                    ${hl.badge ? `<span class="modal-hl-badge">${hl.badge}</span>` : `<span class="modal-hl-num">${String(hIdx + 1).padStart(2, '0')}</span>`}
                    <h4>${hl.title}</h4>
                  </div>
                  <p>${hl.text}</p>
                </div>`
                )
                .join('')}
            </div>`
          : '';
        const imgs = renderImages(sec.images, sec.imageLayout);
        const subs = (sec.subsections || []).map(renderSub).join('');
        const table = sec.table
          ? `<div class="modal-table-wrap"><table class="modal-table">
               <thead><tr>${sec.table.head.map((h, i) => `<th${i === sec.table.head.length - 1 ? ' class="is-hl"' : ''}>${h}</th>`).join('')}</tr></thead>
               <tbody>${sec.table.rows
                 .map((r) => `<tr>${r.map((cell, i) => (i === 0 ? `<th scope="row">${cell}</th>` : `<td${i === r.length - 1 ? ' class="is-hl"' : ''}>${cell}</td>`)).join('')}</tr>`)
                 .join('')}</tbody>
             </table></div>`
          : '';
        const blocks = (n, tone) => Array.from({ length: n }, () => `<i class="sb-block sb-${tone || 'plain'}"></i>`).join('');
        let stepBars = '';
        if (sec.stepBars && sec.stepBars.groups) {
          const total = sec.stepBars.groups.reduce((a, g) => a + g.count, 0);
          stepBars = `<div class="stepbars">
              <div class="stepbars-head"><span class="label">${sec.stepBars.title || ''}</span><span class="stepbars-total"><b>${total}</b> screens</span></div>
              <div class="stepbars-groups">${sec.stepBars.groups
                .map(
                  (g) => `<div class="sb-group" style="flex:${g.count} 1 0">
                    <div class="sb-row">${blocks(g.count, g.tone)}</div>
                    <b>${g.label}</b>
                    <span class="sb-meta${g.tone === 'bad' ? ' is-bad' : ''}">${g.count}${g.note ? ` · ${g.note}` : ''}</span>
                  </div>`
                )
                .join('')}</div>
            </div>`;
        } else if (sec.stepBars && sec.stepBars.compare) {
          stepBars = `<div class="stepbars stepbars--compare">${sec.stepBars.compare
            .map(
              (r) => `<div class="sb-cmp">
                <span class="sb-cmp-label${r.tone === 'good' ? ' c-purple' : ''}">${r.label}</span>
                <div class="sb-row">${blocks(r.count, r.tone)}</div>
                <span class="sb-cmp-note${r.tone === 'good' ? ' c-purple' : ''}">${r.note || ''}</span>
              </div>`
            )
            .join('')}</div>`;
        }
        const bodyOrder = sec.imagesFirst
          ? `${lead}${imgs}${callout}${paras}${table}${stepBars}${pills}${bullets}${splitBlocks}${columns}${highlights}${video}${subs}`
          : `${lead}${paras}${table}${stepBars}${pills}${callout}${bullets}${video}${imgs}${splitBlocks}${columns}${highlights}${subs}`;
        return `<div class="modal-section">${headingHtml}${bodyOrder}</div>`;
      })
      .join('');

    const teamHtml = c.team && !c.meta
      ? `<div class="modal-team">
          <span class="label">The Team</span>
          <p>${c.team.join(' · ')}</p>
        </div>`
      : '';

    modalBody.innerHTML = `
      <img class="modal-hero-img" src="${c.banner}" alt="${escAttr(c.title)}" />
      <div class="modal-content">
        <span class="tag-chip tag-blue modal-when-chip">${c.company} · ${c.year}</span>
        <h2>${c.title}</h2>
        <p class="modal-subtitle">${c.subtitle}</p>
        ${metaHtml}
        ${c.nda ? `<div class="nda-note"><strong>NDA Note:</strong> ${c.nda}</div>` : ''}
        ${sectionsHtml}
        ${teamHtml}
        <div class="modal-footer-nav">
          <button type="button" class="btn btn-ghost" data-jump-case="${prevCase.id}">← ${prevCase.title}</button>
          <button type="button" class="btn btn-primary" data-jump-case="${nextCase.id}">Next: ${nextCase.title} →</button>
        </div>
      </div>
    `;

    modalBackdrop.classList.add('open');
    modalBackdrop.scrollTop = 0;
    document.body.style.overflow = 'hidden';

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    modalBody.querySelectorAll('[data-carousel]').forEach((car) => {
      const slides = Array.from(car.querySelectorAll('.mc-slide'));
      const dots = Array.from(car.querySelectorAll('.mc-dot'));
      const label = car.querySelector('[data-mc-label]');
      if (slides.length < 2) return;
      let cur = 0;
      let timer = null;
      let paused = false;

      const show = (nextIdx) => {
        cur = (nextIdx + slides.length) % slides.length;
        slides.forEach((el, k) => el.classList.toggle('is-active', k === cur));
        dots.forEach((el, k) => el.classList.toggle('is-active', k === cur));
        if (label) label.textContent = slides[cur].dataset.mcCaption || '';
      };

      const stop = () => {
        if (timer) {
          clearInterval(timer);
          timer = null;
        }
      };

      const start = () => {
        stop();
        if (reduceMotion || paused) return;
        timer = setInterval(() => show(cur + 1), 2500);
      };

      car.querySelectorAll('[data-mc-dir]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          show(cur + Number(btn.dataset.mcDir));
          start();
        });
      });

      dots.forEach((dot) => {
        dot.addEventListener('click', (e) => {
          e.stopPropagation();
          show(Number(dot.dataset.mcGoto));
          start();
        });
      });

      car.addEventListener('mouseenter', () => { paused = true; stop(); });
      car.addEventListener('mouseleave', () => { paused = false; start(); });

      start();
      modalCleanups.push(stop);
    });
  }

  function closeCaseModal() {
    if (!modalBackdrop) return;
    clearModalCleanups();
    modalBackdrop.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (archiveGrid) {
    archiveGrid.addEventListener('click', (e) => {
      const card = e.target.closest('.case-card');
      if (card) openCaseModal(card.dataset.caseId);
    });
  }

  document.addEventListener('click', (e) => {
    const opener = e.target.closest('[data-open-case]');
    if (opener) openCaseModal(opener.dataset.openCase);
  });

  if (modalBody) {
    modalBody.addEventListener('click', (e) => {
      const jump = e.target.closest('[data-jump-case]');
      if (jump) {
        openCaseModal(jump.dataset.jumpCase);
        return;
      }
      const zoomImg = e.target.closest('[data-zoom]');
      if (zoomImg) {
        openLightbox(zoomImg.dataset.zoom, zoomImg.dataset.caption || '');
      }
    });
  }

  if (modalClose) modalClose.addEventListener('click', closeCaseModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeCaseModal();
    });
  }

  // 6. Personal Studio Wall & 2D Animation Switcher
  const personalFilterBar = document.getElementById('personalFilterBar');
  const personalGallery = document.getElementById('personalGallery');
  const animationGrid = document.getElementById('animationGrid');

  function renderPersonal(tab) {
    if (!personalGallery || !animationGrid) return;
    if (tab === '2D Animation') {
      personalGallery.style.display = 'none';
      animationGrid.style.display = 'grid';
      if (!animationGrid.dataset.loaded) {
        animationGrid.innerHTML = data.animations
          .map(
            (a) => `
          <article class="anim-card">
            <div class="video-embed">
              <iframe src="${a.vimeo}" title="${a.title}" allow="fullscreen; picture-in-picture" allowfullscreen decoding="async"></iframe>
            </div>
            <div class="anim-body">
              <span class="craft-cat">${a.meta}</span>
              <h3>${a.title}</h3>
              <p>${a.description}</p>
            </div>
          </article>
        `
          )
          .join('');
        animationGrid.dataset.loaded = 'true';
      }
      return;
    }

    animationGrid.style.display = 'none';
    personalGallery.style.display = 'block';
    const items =
      tab === 'All'
        ? data.personalItems
        : data.personalItems.filter((item) => item.category === tab);

    personalGallery.innerHTML = items
      .map(
        (item) => `
        <article class="craft-card" data-zoom="${item.src}" data-caption="${item.caption.replace(/"/g, '&quot;')}">
          <img src="${item.src}" alt="${item.caption.replace(/"/g, '')}" decoding="async" />
          <div class="craft-caption">
            <span class="craft-cat">${item.category}</span>
            <p>${item.caption}</p>
          </div>
        </article>
      `
      )
      .join('');
  }

  if (personalFilterBar) {
    personalFilterBar.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      personalFilterBar.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderPersonal(btn.dataset.filter);
    });
  }
  renderPersonal('All');

  // 7. Global Lightbox (Personal cards, Process diagram, Urdu books)
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');

  function openLightbox(src, caption) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxCaption.textContent = caption || '';
    lightbox.classList.add('open');
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-zoom]');
    if (trigger && !trigger.closest('#modalBody')) {
      openLightbox(trigger.dataset.zoom, trigger.dataset.caption || '');
    }
  });

  if (lightbox) {
    lightbox.addEventListener('click', closeLightbox);
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (lightbox && lightbox.classList.contains('open')) {
        closeLightbox();
      } else if (modalBackdrop && modalBackdrop.classList.contains('open')) {
        closeCaseModal();
      }
    }
  });
})();

// v3 — rotating intro line, swipe-card controls, "watch the shorts" shortcut
(function () {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Rotating "I empower ___ with tools that work."
  const rot = document.getElementById('rotator');
  const words = ['Android developers', 'XR builders', 'glasses-first apps', 'curious makers'];
  if (rot && !reduce) {
    let i = 0;
    setInterval(() => {
      rot.classList.add('out');
      setTimeout(() => {
        i = (i + 1) % words.length;
        rot.textContent = words[i];
        rot.classList.remove('out');
      }, 250);
    }, 2600);
  }

  // Swipe rows: arrow buttons + "01 / 05" counter
  document.querySelectorAll('.swipe').forEach((row) => {
    const cards = Array.from(row.children);
    const counter = document.querySelector(`.swipe-count[data-for="${row.id}"]`);
    const pad = (n) => String(n).padStart(2, '0');
    const current = () => {
      const left = row.scrollLeft;
      let idx = 0;
      cards.forEach((c, k) => { if (c.offsetLeft - row.offsetLeft <= left + 20) idx = k; });
      if (row.scrollLeft + row.clientWidth >= row.scrollWidth - 4) idx = cards.length - 1;
      return idx;
    };
    const update = () => { if (counter) counter.textContent = `${pad(current() + 1)} / ${pad(cards.length)}`; };
    row.addEventListener('scroll', () => window.requestAnimationFrame(update), { passive: true });
    update();
    document.querySelectorAll(`.swipe-btn[data-swipe="${row.id}"]`).forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = Math.max(0, Math.min(cards.length - 1, current() + Number(btn.dataset.dir)));
        row.scrollTo({ left: cards[next].offsetLeft - row.offsetLeft, behavior: reduce ? 'auto' : 'smooth' });
      });
    });
  });

  // "Watch the shorts" opens the gallery on the 2D Animation tab
  const showAnim = document.getElementById('showAnim');
  const allMakes = document.getElementById('allMakes');
  if (showAnim && allMakes) {
    showAnim.addEventListener('click', (e) => {
      e.stopPropagation();
      allMakes.open = true;
      const tab = document.querySelector('#personalFilterBar .filter-btn[data-filter="2D Animation"]');
      if (tab) tab.click();
      allMakes.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    });
  }

  // Horizontal timeline: start scrolled to most recent (right), show edge arrows whenever content extends off-screen
  const tlStage = document.getElementById('timelineStage');
  const tlWrap = document.getElementById('timelineWrap');
  if (tlStage && tlWrap) {
    const leftArrow = tlStage.querySelector('.tl-edge--left');
    const rightArrow = tlStage.querySelector('.tl-edge--right');
    let userScrolledTl = false;

    const updateTlArrows = () => {
      const maxScroll = tlWrap.scrollWidth - tlWrap.clientWidth;
      const hasOverflow = maxScroll > 4;
      if (leftArrow) leftArrow.classList.toggle('is-visible', hasOverflow && tlWrap.scrollLeft > 10);
      if (rightArrow) rightArrow.classList.toggle('is-visible', hasOverflow && tlWrap.scrollLeft < maxScroll - 170);
    };

    const scrollToLatest = () => {
      tlWrap.scrollLeft = tlWrap.scrollWidth;
      updateTlArrows();
    };

    scrollToLatest();
    window.requestAnimationFrame(scrollToLatest);
    window.addEventListener('load', () => { if (!userScrolledTl) scrollToLatest(); });
    window.addEventListener('resize', () => {
      if (!userScrolledTl) scrollToLatest();
      else updateTlArrows();
    });

    tlWrap.addEventListener('scroll', () => {
      window.requestAnimationFrame(updateTlArrows);
    }, { passive: true });
    ['pointerdown', 'touchstart', 'wheel'].forEach((evt) => {
      tlWrap.addEventListener(evt, () => { userScrolledTl = true; }, { passive: true, once: true });
    });

    if (leftArrow) {
      leftArrow.addEventListener('click', () => {
        userScrolledTl = true;
        tlWrap.scrollBy({ left: -240, behavior: reduce ? 'auto' : 'smooth' });
      });
    }
    if (rightArrow) {
      rightArrow.addEventListener('click', () => {
        userScrolledTl = true;
        tlWrap.scrollBy({ left: 240, behavior: reduce ? 'auto' : 'smooth' });
      });
    }
  }
})();
