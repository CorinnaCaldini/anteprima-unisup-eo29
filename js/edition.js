(function () {
  const data = window.UNISUP_EDITION;
  const root = document.getElementById('edition-app');
  if (!data || !root) return;

  const esc = (s) =>
    String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const ambiti = data.ambiti || {};
  const stands = (data.map && data.map.stands) || [];

  // 1. HERO & EDITION SWITCHER
  const navPills = (data.editionsNav || [])
    .map((ed) => {
      const current = ed.year === data.year ? ' aria-current="page" class="ed-year-pill is-current"' : ' class="ed-year-pill"';
      return `<a href="${esc(ed.href)}"${current}>${esc(ed.year)}</a>`;
    })
    .join('');

  const calendarIcon = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="17" rx="3"/>
      <path d="M8 2v4M16 2v4M3 10h18"/>
    </svg>`;

  const dateText = data.dateFull || `Edizione ${data.year}`;
  const dateInner = data.dateIso
    ? `<time datetime="${esc(data.dateIso)}">${esc(dateText)}</time>`
    : esc(dateText);

  const heroHtml = `
    <section class="u-band ed-hero">
      <div class="container">
        <nav class="breadcrumb" aria-label="Percorso">
          <a href="index.html">UniSuperiori</a>
          <span aria-hidden="true">/</span>
          <a href="index.html#edizioni">Edizioni</a>
          <span aria-hidden="true">/</span>
          <span>${esc(data.year)}</span>
        </nav>

        <div class="ed-hero-grid">
          <div>
            <div class="u-date-pill">${calendarIcon}${dateInner}</div>
            <h1 class="u-hero-title ed-title">
              <span class="u-a">UNI</span><span class="u-dash">-</span><span class="u-s">SUPERIORI</span>
              <span class="ed-title-year">${esc(data.year)}</span>
            </h1>
            ${data.summary ? `<p class="u-lead">${esc(data.summary)}</p>` : ''}
            ${
              data.venue
                ? `<p class="ed-venue">
                    <img src="../assets/icons/location-sage.svg" alt="" width="20" height="20" aria-hidden="true">
                    <span>${esc(data.venue)}</span>
                  </p>`
                : ''
            }
          </div>

          <div class="ed-switcher-box">
            <span class="u-eyebrow u-eyebrow--sage">Archivio edizioni</span>
            <div class="ed-year-list" aria-label="Cambia edizione">${navPills}</div>
            <a class="section-link" href="index.html">← Torna alla pagina UniSuperiori</a>
          </div>
        </div>
      </div>
    </section>
  `;

  if (data.comingSoon) {
    const comingSoonHtml = `
      <section class="u-band u-band--carta">
        <div class="container">
          <div class="ed-coming-soon">
            <span class="tag tag--unisup-sage">In arrivo</span>
            <h2 class="u-h2 u-h2--oliva">Scheda in preparazione</h2>
            <p class="u-body-p">
              ${esc(data.comingSoonNote || `I contenuti completi dell’edizione ${data.year} di UniSuperiori sono in preparazione e saranno pubblicati presto in questa pagina.`)}
            </p>
            <div class="btn-group">
              <a class="btn btn-u-primary" href="2026.html">Esplora l’edizione 2026</a>
              <a class="btn btn-u-secondary" href="index.html#edizioni">Torna all’archivio</a>
            </div>
          </div>
        </div>
      </section>
    `;
    root.innerHTML = heroHtml + comingSoonHtml;
    return;
  }

  // 2. ORARI & PDF SCARICABILI
  const hasSchedule = Array.isArray(data.schedule) && data.schedule.length > 0;
  const hasPdfs = Array.isArray(data.pdfs) && data.pdfs.length > 0;
  let infoHtml = '';
  if (hasSchedule || hasPdfs) {
    const scheduleItems = (data.schedule || [])
      .map((s) => {
        const isBreak = /intervallo|pausa/i.test(s.label || '');
        return `
        <li${isBreak ? ' class="ed-sched--break"' : ''}>
          <time class="ed-time-badge">${esc(s.time)}</time>
          <div class="ed-sched-body">
            <strong>${esc(s.label)}</strong>
            ${s.note ? `<p>${esc(s.note)}</p>` : ''}
          </div>
        </li>`;
      })
      .join('');

    const pdfItems = (data.pdfs || [])
      .map(
        (p) => `
        <a class="ed-pdf-card" href="${esc(p.href)}" target="_blank" rel="noopener noreferrer">
          <div>
            <strong>${esc(p.title)}</strong>
            <span>${esc(p.desc)}</span>
          </div>
          <span class="ed-pdf-tag">PDF ↓</span>
        </a>`
      )
      .join('');

    infoHtml = `
      <section class="u-band u-band--carta" id="programma">
        <div class="container">
          <div class="ed-info-grid">
            ${
              hasSchedule
                ? `<div>
                    <span class="u-eyebrow">Programma</span>
                    <h2 class="u-h2">Gli orari della giornata</h2>
                    <ol class="ed-schedule-list">${scheduleItems}</ol>
                  </div>`
                : ''
            }
            ${
              hasPdfs
                ? `<div>
                    <span class="u-eyebrow u-eyebrow--sage">Materiali ufficiali</span>
                    <h2 class="u-h2 u-h2--oliva">Scarica i PDF ${esc(data.year)}</h2>
                    <div class="ed-pdf-list">${pdfItems}</div>
                  </div>`
                : ''
            }
          </div>
        </div>
      </section>
    `;
  }

  // 3. MAPPA INTERATTIVA DELLA PALESTRA + ELENCO FILTRABILE
  let mapHtml = '';
  if (stands.length > 0) {
    const filterButtons = [
      `<button type="button" class="ed-filter is-active" data-ambito="tutti" aria-pressed="true"><i style="background:var(--inchiostro)"></i>Tutti (${stands.length})</button>`,
      ...Object.entries(ambiti).map(([key, info]) => {
        const count = stands.filter((s) => (key === 'its' ? s.isIts || s.ambito === 'its' : s.ambito === key)).length;
        if (!count) return '';
        return `<button type="button" class="ed-filter" data-ambito="${esc(key)}" aria-pressed="false"><i style="background:${esc(info.color)}"></i>${esc(info.label)} (${count})</button>`;
      })
    ].join('');

    mapHtml = `
      <section class="u-band" id="mappa">
        <div class="container">
          <span class="u-eyebrow">Esplora la palestra</span>
          <h2 class="u-h2">Mappa interattiva degli stand</h2>
          <p class="u-lead">
            Clicca su un banchino nella mappa (o cercalo per nome) per vedere l’ambito e i dettagli. I banchini con l’esagono bianco indicano gli <strong>ITS Academy</strong>.
          </p>

          <div class="ed-map-controls">
            <div class="ed-search-wrap">
              <label for="stand-search" class="sr-only">Cerca una facoltà, un ITS o un ente</label>
              <input id="stand-search" type="search" placeholder="Cerca uno stand (es. Psicologia, Medicina, ITS, Design...)" autocomplete="off">
            </div>
            <div class="ed-filter-bar" role="group" aria-label="Filtra gli stand per ambito">${filterButtons}</div>
          </div>

          <div class="ed-map-layout">
            <div class="ed-map-stage">
              <div class="ed-svg-wrap" id="ed-svg-wrap"></div>
              <p class="ed-map-hint">Suggerimento: puoi scorrere orizzontalmente la mappa su smartphone oppure usare l’elenco filtrabile qui sotto.</p>
            </div>

            <aside class="ed-detail-panel" id="ed-detail-panel" aria-live="polite">
              <span class="u-eyebrow u-eyebrow--sage">Scheda postazione</span>
              <h3 class="u-h3" id="ed-detail-title">Seleziona uno stand</h3>
              <p class="u-body-p" id="ed-detail-desc">
                Tocca un banchino sulla mappa della palestra o una voce nell’elenco per visualizzare ambito, posizione e collegamenti utili.
              </p>
              <div id="ed-detail-extra"></div>
            </aside>
          </div>

          <div class="ed-stands-directory">
            <div class="ed-dir-head">
              <h3 class="u-h3">Elenco banchini <span id="ed-stand-count">(${stands.length})</span></h3>
              <button type="button" class="ed-reset-btn" id="ed-reset-filters" hidden>Azzera filtri</button>
            </div>
            <div class="ed-stands-grid" id="ed-stands-grid"></div>
          </div>
        </div>
      </section>
    `;
  }

  // 4. PARTNER DELL'EDIZIONE
  let partnersHtml = '';
  if (Array.isArray(data.partners) && data.partners.length > 0) {
    const partnerCards = data.partners
      .map((p) => {
        const contacts = [];
        if (p.address) contacts.push(`<li><img src="../assets/icons/location-sage.svg" alt="" aria-hidden="true"><span>${esc(p.address)}</span></li>`);
        if (p.phone) contacts.push(`<li><img src="../assets/icons/call-sage.svg" alt="" aria-hidden="true"><a href="tel:${esc(p.phone.replace(/\s+/g, ''))}">${esc(p.phone)}</a></li>`);
        if (p.email) contacts.push(`<li><img src="../assets/icons/mail-gray.svg" alt="" aria-hidden="true"><a href="mailto:${esc(p.email)}">${esc(p.email)}</a></li>`);
        if (p.url) contacts.push(`<li><img src="../assets/icons/star-sage.svg" alt="" aria-hidden="true"><a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${esc(p.urlLabel || p.url)}</a></li>`);

        const logoStyle = p.logoBg ? ` style="background:${esc(p.logoBg)}"` : '';
        return `
          <article class="u-partner-card ed-partner-card">
            ${p.logo ? `<div class="ed-partner-logo"${logoStyle}><img src="${esc(p.logo)}" alt="Logo ${esc(p.name)}"></div>` : ''}
            <span class="tag tag--progetto" style="margin-bottom:10px">${esc(p.role || 'Partner edizione')}</span>
            <h3>${esc(p.name)}</h3>
            ${p.description ? `<p class="u-body-p" style="margin-bottom:10px">${esc(p.description)}</p>` : ''}
            ${contacts.length ? `<ul class="u-contact-list">${contacts.join('')}</ul>` : ''}
          </article>
        `;
      })
      .join('');

    partnersHtml = `
      <section class="u-band u-band--carta" id="partner-edizione">
        <div class="container">
          <span class="u-eyebrow u-eyebrow--sage">Collaborazioni ${esc(data.year)}</span>
          <h2 class="u-h2 u-h2--oliva">Partner dell’edizione ${esc(data.year)}</h2>
          <p class="u-lead">
            Accanto ai partner permanenti di salute mentale (<a class="section-link" href="index.html#partner">Ambulatorio Salute Mentale Adulti e Centro diurno “Il Prato”</a>), queste realtà hanno collaborato all’edizione ${esc(data.year)}.
          </p>
          <div class="u-partners-grid">${partnerCards}</div>
        </div>
      </section>
    `;
  }

  // 5. GALLERIA FOTO (nascosta automaticamente se gallery e socialLinks sono vuoti)
  const hasGallery = (Array.isArray(data.gallery) && data.gallery.length > 0) || (Array.isArray(data.socialLinks) && data.socialLinks.length > 0);
  let galleryHtml = '';
  if (hasGallery) {
    const imgs = (data.gallery || [])
      .map(
        (g) => `
        <button type="button" class="ed-photo-btn" data-lightbox-item${g.caption ? ` data-caption="${esc(g.caption)}"` : ''} aria-label="Apri foto: ${esc(g.alt || 'Foto evento')}">
          <img src="${esc(g.src)}" alt="${esc(g.alt || 'Foto edizione ' + data.year)}" loading="lazy" decoding="async">
        </button>`
      )
      .join('');
    const socials = (data.socialLinks || [])
      .map(
        (s) => `<a class="btn btn-u-secondary" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.label)} →</a>`
      )
      .join('');

    galleryHtml = `
      <section class="u-band" id="galleria">
        <div class="container">
          <span class="u-eyebrow">Ricordi della giornata</span>
          <h2 class="u-h2">Galleria foto ${esc(data.year)}</h2>
          ${imgs ? `<div class="ed-gallery-grid" data-lightbox-gallery>${imgs}</div>` : ''}
          ${socials ? `<div class="btn-group">${socials}</div>` : ''}
        </div>
      </section>
      ${
        imgs
          ? `<dialog id="slide-lightbox" class="lightbox-dialog" closedby="any" aria-label="Anteprima fotografia ingrandita">
              <div class="lightbox-shell">
                <div class="lightbox-bar">
                  <span class="lightbox-counter" data-lightbox-counter>1 / ${(data.gallery || []).length}</span>
                  <form method="dialog">
                    <button type="submit" class="lightbox-close" aria-label="Chiudi anteprima" autofocus>✕</button>
                  </form>
                </div>
                <div class="lightbox-stage">
                  <button type="button" class="lightbox-nav lightbox-nav--prev" data-lightbox-prev aria-label="Foto precedente">‹</button>
                  <img class="lightbox-img" data-lightbox-img src="" alt="">
                  <button type="button" class="lightbox-nav lightbox-nav--next" data-lightbox-next aria-label="Foto successiva">›</button>
                </div>
                <p class="lightbox-caption" data-lightbox-caption></p>
              </div>
            </dialog>`
          : ''
      }
    `;
  }

  // 6. TESTIMONIANZE (nascosta automaticamente se testimonials è vuoto)
  const hasTestimonials = Array.isArray(data.testimonials) && data.testimonials.length > 0;
  let testimonialsHtml = '';
  if (hasTestimonials) {
    const roleLabels = { studente: 'Studenti', volontario: 'Volontari', ente: 'Enti e Aziende' };
    const rolesPresent = ['studente', 'volontario', 'ente'].filter((r) => data.testimonials.some((t) => t.role === r));
    const roleBtns = [
      `<button type="button" class="filter-pill is-active" data-role="tutti" aria-pressed="true">Tutte</button>`,
      ...rolesPresent.map((r) => `<button type="button" class="filter-pill" data-role="${r}" aria-pressed="false">${roleLabels[r]}</button>`)
    ].join('');

    const quoteCards = data.testimonials
      .map(
        (t) => `
        <article class="quote-card" data-role="${esc(t.role)}">
          <span class="tag tag--blog" style="margin-bottom:10px">${esc(roleLabels[t.role] || t.role)}</span>
          <blockquote class="quote">
            «${esc(t.text)}»
            <small>${esc(t.author)}${t.org ? ' · ' + esc(t.org) : ''}</small>
          </blockquote>
        </article>`
      )
      .join('');

    testimonialsHtml = `
      <section class="u-band u-band--carta" id="testimonianze">
        <div class="container">
          <span class="u-eyebrow u-eyebrow--sage">Voci dall’edizione</span>
          <h2 class="u-h2 u-h2--oliva">Testimonianze e racconti</h2>
          <div class="filter-bar" role="group" aria-label="Filtra testimonianze per ruolo">${roleBtns}</div>
          <div class="quotes-grid">${quoteCards}</div>
        </div>
      </section>
    `;
  }

  root.innerHTML = heroHtml + infoHtml + mapHtml + partnersHtml + galleryHtml + testimonialsHtml;

  // ================= SVG MAP BUILDER & INTERACTIVITY =================
  if (stands.length > 0) {
    const cols = data.map.cols || 13;
    const rows = data.map.rows || 6;
    const svgW = 1240;
    const svgH = 620;
    const padX = 56;
    const padY = 46;
    const courtW = svgW - padX * 2;
    const courtH = svgH - padY * 2 - 26;
    const cellW = courtW / cols;
    const cellH = courtH / rows;

    const svgNS = 'http://www.w3.org/2000/svg';
    const el = (tag, attrs = {}, text = '') => {
      const node = document.createElementNS(svgNS, tag);
      Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
      if (text) node.textContent = text;
      return node;
    };

    const svg = el('svg', {
      viewBox: `0 0 ${svgW} ${svgH}`,
      class: 'ed-map-svg',
      role: 'img',
      'aria-label': `Mappa interattiva della palestra per UniSuperiori ${data.year}`
    });

    // Court background & subtle basketball/volleyball lines
    const courtG = el('g', { class: 'ed-court', 'aria-hidden': 'true' });
    courtG.appendChild(el('rect', { x: padX - 18, y: padY - 16, width: courtW + 36, height: courtH + 30, rx: 18, fill: '#FFF8EE', stroke: '#D8C4A8', 'stroke-width': 2 }));
    courtG.appendChild(el('rect', { x: padX, y: padY, width: courtW, height: courtH, rx: 8, fill: 'none', stroke: 'rgba(129,87,52,0.18)', 'stroke-width': 2 }));
    // Center line & circle
    const midX = padX + courtW / 2;
    const midY = padY + courtH / 2;
    courtG.appendChild(el('line', { x1: midX, y1: padY, x2: midX, y2: padY + courtH, stroke: 'rgba(129,87,52,0.16)', 'stroke-width': 2 }));
    courtG.appendChild(el('circle', { cx: midX, cy: midY, r: 66, fill: 'none', stroke: 'rgba(129,87,52,0.16)', 'stroke-width': 2 }));
    // Left & right keys
    courtG.appendChild(el('rect', { x: padX, y: midY - 76, width: 120, height: 152, fill: 'none', stroke: 'rgba(129,87,52,0.13)', 'stroke-width': 2 }));
    courtG.appendChild(el('rect', { x: padX + courtW - 120, y: midY - 76, width: 120, height: 152, fill: 'none', stroke: 'rgba(129,87,52,0.13)', 'stroke-width': 2 }));
    courtG.appendChild(el('circle', { cx: padX + 120, cy: midY, r: 44, fill: 'none', stroke: 'rgba(129,87,52,0.12)', 'stroke-width': 2 }));
    courtG.appendChild(el('circle', { cx: padX + courtW - 120, cy: midY, r: 44, fill: 'none', stroke: 'rgba(129,87,52,0.12)', 'stroke-width': 2 }));
    svg.appendChild(courtG);

    // Ingresso marker bottom-right
    if (data.map.ingresso) {
      const ingX = padX + courtW - 44;
      const ingY = padY + courtH + 34;
      const ingG = el('g', { class: 'ed-ingresso', 'aria-hidden': 'true' });
      ingG.appendChild(el('path', { d: `M${ingX} ${ingY - 26} l-9 10 h5 v10 h8 v-10 h5 z`, fill: '#D8B48A' }));
      ingG.appendChild(el('text', { x: ingX, y: ingY + 8, 'text-anchor': 'middle', fill: '#B58D63', 'font-size': '13', 'font-weight': '700', 'letter-spacing': '1.2' }, data.map.ingresso.label || 'INGRESSO'));
      svg.appendChild(ingG);
    }

    // Helper: wrap short SVG stand label in up to 3 lines
    const wrapLabel = (text, maxChars = 13) => {
      const words = text.split(' ');
      const lines = [];
      let cur = '';
      words.forEach((w) => {
        if ((cur + ' ' + w).trim().length <= maxChars || !cur) {
          cur = (cur + ' ' + w).trim();
        } else {
          lines.push(cur);
          cur = w;
        }
      });
      if (cur) lines.push(cur);
      if (lines.length > 3) {
        return [lines[0], lines[1], lines.slice(2).join(' ').slice(0, maxChars) + '…'];
      }
      return lines;
    };

    const standsLayer = el('g', { class: 'ed-stands-layer' });
    const standNodes = new Map();

    stands.forEach((st) => {
      const cx = padX + (st.col - 0.5) * cellW;
      const cy = padY + (st.row - 0.5) * cellH - 8;
      const boxW = 36;
      const boxH = 24;
      const color = (ambiti[st.ambito] && ambiti[st.ambito].color) || '#82846B';

      const g = el('g', {
        class: 'ed-stand-node',
        tabindex: '0',
        role: 'button',
        'data-id': st.id,
        'aria-label': `${st.name} (${(ambiti[st.ambito] && ambiti[st.ambito].label) || st.ambito})`
      });

      // Hit area
      g.appendChild(el('rect', { x: cx - cellW / 2 + 2, y: cy - 18, width: cellW - 4, height: cellH - 6, rx: 8, class: 'ed-stand-hit' }));

      // Colored desk rectangle
      if (st.special === 'outlined') {
        g.appendChild(el('rect', { x: cx - boxW / 2, y: cy - boxH / 2, width: boxW, height: boxH, rx: 4, fill: '#FFF8EE', stroke: color, 'stroke-width': 2.5, class: 'ed-stand-box' }));
      } else {
        g.appendChild(el('rect', { x: cx - boxW / 2, y: cy - boxH / 2, width: boxW, height: boxH, rx: 4, fill: color, class: 'ed-stand-box' }));
      }

      // White hexagon inside ITS stands
      if (st.isIts) {
        const r = 7;
        const pts = Array.from({ length: 6 }, (_, i) => {
          const a = (Math.PI / 3) * i - Math.PI / 6;
          return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
        }).join(' ');
        g.appendChild(el('polygon', { points: pts, fill: 'none', stroke: '#FFF8EE', 'stroke-width': 1.6, 'pointer-events': 'none' }));
      }

      // Mini planet inside Spazio Interattivo
      if (st.special === 'planet') {
        g.appendChild(el('circle', { cx, cy, r: 5, fill: 'none', stroke: '#FFF8EE', 'stroke-width': 1.5, 'pointer-events': 'none' }));
        g.appendChild(el('ellipse', { cx, cy, rx: 10, ry: 3.4, transform: `rotate(-20 ${cx} ${cy})`, fill: 'none', stroke: '#FFF8EE', 'stroke-width': 1.3, 'pointer-events': 'none' }));
      }

      // Label lines below box
      const lines = wrapLabel(st.name.toUpperCase(), 13);
      const textEl = el('text', { x: cx, y: cy + boxH / 2 + 13, 'text-anchor': 'middle', class: 'ed-stand-label' });
      lines.forEach((ln, idx) => {
        textEl.appendChild(el('tspan', { x: cx, dy: idx === 0 ? '0' : '10.5' }, ln));
      });
      g.appendChild(textEl);

      g.addEventListener('click', () => selectStand(st.id));
      g.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectStand(st.id);
        }
      });

      standsLayer.appendChild(g);
      standNodes.set(st.id, g);
    });

    svg.appendChild(standsLayer);
    document.getElementById('ed-svg-wrap').appendChild(svg);

    // State & references
    const standsById = new Map(stands.map((s) => [s.id, s]));
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let activeAmbito = 'tutti';
    let searchTerm = '';
    let selectedId = null;

    const searchInput = document.getElementById('stand-search');
    const gridEl = document.getElementById('ed-stands-grid');
    const countEl = document.getElementById('ed-stand-count');
    const resetBtn = document.getElementById('ed-reset-filters');
    const detailPanel = document.getElementById('ed-detail-panel');
    const detailTitle = document.getElementById('ed-detail-title');
    const detailDesc = document.getElementById('ed-detail-desc');
    const detailExtra = document.getElementById('ed-detail-extra');
    const filterBtns = Array.from(document.querySelectorAll('.ed-filter'));

    function matchesFilter(st) {
      const ambitoOk =
        activeAmbito === 'tutti' ||
        (activeAmbito === 'its' ? Boolean(st.isIts || st.ambito === 'its') : st.ambito === activeAmbito);
      const q = searchTerm.trim().toLowerCase();
      const textOk =
        !q ||
        st.name.toLowerCase().includes(q) ||
        (st.note && st.note.toLowerCase().includes(q)) ||
        ((ambiti[st.ambito] && ambiti[st.ambito].label.toLowerCase()) || '').includes(q);
      return ambitoOk && textOk;
    }

    function selectStand(id) {
      selectedId = id;
      const st = standsById.get(id);
      if (!st) return;

      standNodes.forEach((node, key) => node.classList.toggle('is-selected', key === id));
      gridEl.querySelectorAll('.ed-stand-chip').forEach((chip) => chip.classList.toggle('is-selected', chip.dataset.id === id));

      const amb = ambiti[st.ambito] || { label: st.ambito, color: '#82846B' };
      detailTitle.textContent = st.name;
      detailDesc.textContent =
        st.note ||
        `Postazione dell’ambito ${amb.label} presente in palestra durante UniSuperiori ${data.year}.`;

      const badges = [
        `<span class="ed-detail-badge" style="background:${esc(amb.color)}">${esc(amb.label)}</span>`,
        st.isIts ? `<span class="ed-detail-badge" style="background:#4C1D20">ITS Academy</span>` : '',
        `<span class="ed-detail-pos">Fila ${st.row} · Colonna ${st.col}</span>`
      ].join('');

      const uiloBtn = st.link_uilo
        ? `<div class="btn-group" style="margin-top:16px"><a class="btn btn-u-primary" href="${esc(st.link_uilo)}" target="_blank" rel="noopener noreferrer">Scopri su Uilo Orienta →</a></div>`
        : '';

      const contactsHtml = st.contacts
        ? `<p class="u-body-p" style="margin-top:12px;font-size:.9rem"><strong>Contatti:</strong> ${esc(st.contacts)}</p>`
        : '';

      detailExtra.innerHTML = `<div class="ed-detail-tags">${badges}</div>${contactsHtml}${uiloBtn}`;
    }

    function renderDirectory() {
      const visible = stands.filter(matchesFilter);
      countEl.textContent = `(${visible.length} di ${stands.length})`;
      resetBtn.hidden = activeAmbito === 'tutti' && !searchTerm.trim();

      standNodes.forEach((node, id) => {
        const st = standsById.get(id);
        node.classList.toggle('is-dimmed', !st || !matchesFilter(st));
      });

      if (visible.length === 0) {
        gridEl.innerHTML = `<p class="u-body-p">Nessuno stand trovato con questi filtri. Prova a cercare un’altra parola.</p>`;
        return;
      }

      gridEl.innerHTML = visible
        .map((st) => {
          const amb = ambiti[st.ambito] || { color: '#82846B' };
          const sel = st.id === selectedId ? ' is-selected' : '';
          return `
            <button type="button" class="ed-stand-chip${sel}" data-id="${esc(st.id)}">
              <i style="background:${esc(amb.color)}"></i>
              <span>${esc(st.name)}${st.isIts ? ' <em>· ITS</em>' : ''}</span>
            </button>`;
        })
        .join('');
    }

    gridEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.ed-stand-chip');
      if (!btn) return;
      selectStand(btn.dataset.id);
      detailPanel.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'nearest' });
    });

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        activeAmbito = btn.dataset.ambito;
        renderDirectory();
      });
    });

    searchInput.addEventListener('input', (e) => {
      searchTerm = e.target.value;
      renderDirectory();
    });

    resetBtn.addEventListener('click', () => {
      activeAmbito = 'tutti';
      searchTerm = '';
      searchInput.value = '';
      filterBtns.forEach((b) => {
        const active = b.dataset.ambito === 'tutti';
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      renderDirectory();
    });

    renderDirectory();
  }

  // Lightbox condiviso (definito in main.js) per le foto della galleria
  if (typeof window.initSlideLightbox === 'function') {
    window.initSlideLightbox();
  }

  // Testimonial role filters (when testimonials exist)
  const roleFilterBtns = Array.from(document.querySelectorAll('#testimonianze .filter-pill'));
  roleFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      roleFilterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      const role = btn.dataset.role;
      document.querySelectorAll('#testimonianze .quote-card').forEach((c) => {
        c.classList.toggle('is-hidden', role !== 'tutti' && c.dataset.role !== role);
      });
    });
  });
})();
