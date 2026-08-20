(() => {
  /* ================================================================
     TETAPAN - gantikan dua nilai ini selepas awak sediakan
     Google Sheet + Google Form (lihat panduan di bawah fail ini,
     atau README.md dalam folder yang sama).
     ================================================================ */
  const CONFIG = {
    // ID Google Sheet (bahagian dalam URL antara /d/ dan /edit)
    SHEET_ID: '18wW6svwwNnshSKkIFHprcdk8vC9f2a7UyR_JFF3NSSw',
    // Nombor gid tab/helaian dalam Sheet (bahagian "gid=..." dalam URL Sheet)
    SHEET_GID: '749814127',
    // Link isi borang bagi Google Form awak (butang + Tambah akan buka ini)
    FORM_URL: 'https://docs.google.com/forms/d/e/1FAIpQLSehSblknl84v2XY1sp1kfDrupllJM2xPHl21fFkTgig1Bwn5w/viewform',
  };

  const isConfigured = !CONFIG.SHEET_ID.startsWith('GANTI_') && !CONFIG.FORM_URL.startsWith('GANTI_');

  /* ---------------- Tema (light/dark) ---------------- */
  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');

  const sunIcon = '<circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"></path>';
  const moonIcon = '<path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"></path>';

  function applyTheme(theme) {
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
      themeIcon.innerHTML = moonIcon;
    } else {
      root.setAttribute('data-theme', 'light');
      themeIcon.innerHTML = sunIcon;
    }
  }

  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'));

  themeToggle.addEventListener('click', () => {
    const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('theme', next);
  });

  /* ---------------- Nav mobile ---------------- */
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 8);
  }, { passive: true });

  /* ---------------- Butang "+ Tambah" ---------------- */
  const addButton = document.getElementById('add-button');
  addButton.addEventListener('click', () => {
    if (!isConfigured) {
      alert('Google Form belum disambungkan lagi. Tetapkan CONFIG.SHEET_ID dan CONFIG.FORM_URL dalam script.js dahulu.');
      return;
    }
    window.open(CONFIG.FORM_URL, '_blank', 'noopener');
  });

  /* ---------------- Reveal on scroll ---------------- */
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function observeReveal(elements) {
    if (reduceMotion || !('IntersectionObserver' in window)) {
      elements.forEach(el => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    elements.forEach(el => io.observe(el));
  }
  observeReveal(document.querySelectorAll('.reveal'));

  /* ---------------- Tab kategori dokumen ---------------- */
  let activeTab = 'semua';

  function bindTabs() {
    document.querySelectorAll('.tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        activeTab = tab.dataset.tab;
        filterDocs();
      });
    });
  }
  bindTabs();

  function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  function renderTabs(docs) {
    const seen = new Set();
    const categories = [];
    docs.forEach(item => {
      const slug = (item.kategori || '').toLowerCase().trim();
      if (slug && !seen.has(slug)) { seen.add(slug); categories.push(slug); }
    });
    if (!categories.length) return;

    const tabsEl = document.getElementById('tabs');
    const buttons = ['semua', ...categories].map(slug => `
      <button class="tab${slug === 'semua' ? ' active' : ''}" data-tab="${escapeHTML(slug)}">${slug === 'semua' ? 'Semua' : escapeHTML(capitalize(slug))}</button>
    `).join('');
    tabsEl.innerHTML = buttons;
    activeTab = 'semua';
    bindTabs();
  }

  function filterDocs() {
    document.querySelectorAll('.doc-card').forEach(card => {
      const matchesTab = activeTab === 'semua' || card.dataset.category === activeTab;
      card.classList.toggle('hidden-by-tab', !matchesTab);
    });
    updateEmptyState();
  }

  /* ---------------- Carian global ---------------- */
  const searchInput = document.getElementById('search-input');
  const emptyState = document.getElementById('empty-state');

  function updateEmptyState() {
    const anyDocVisible = Array.from(document.querySelectorAll('.doc-card')).some(c =>
      !c.classList.contains('hidden-by-tab') && !c.classList.contains('hidden-by-search')
    );
    const anySystemVisible = Array.from(document.querySelectorAll('#bento-grid .card')).some(c =>
      !c.classList.contains('hidden-by-search')
    );
    const query = searchInput.value.trim();
    emptyState.classList.toggle('show', query !== '' && !anyDocVisible && !anySystemVisible);
  }

  function applySearch() {
    const query = searchInput.value.trim().toLowerCase();
    document.querySelectorAll('#bento-grid .card').forEach(card => {
      const haystack = card.dataset.search || '';
      card.classList.toggle('hidden-by-search', query !== '' && !haystack.includes(query));
    });
    document.querySelectorAll('.doc-card').forEach(card => {
      const haystack = card.dataset.search || '';
      card.classList.toggle('hidden-by-search', query !== '' && !haystack.includes(query));
    });
    updateEmptyState();
  }

  searchInput.addEventListener('input', applySearch);

  /* ================================================================
     Data dari Google Sheet (pilihan) - jika CONFIG belum ditetapkan,
     kad contoh yang sedia ada dalam index.html terus kekal dipaparkan.
     ================================================================ */
  const systemIcon = '<rect x="3" y="4" width="18" height="17" rx="2"></rect><path d="M3 10h18"></path>';
  const docIcon = '<path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"></path><path d="M14 2v6h6"></path>';
  const linkArrow = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M7 7h10v10"></path></svg>';

  function parseCSV(text) {
    const rows = [];
    let row = [];
    let field = '';
    let inQuotes = false;
    for (let i = 0; i < text.length; i++) {
      const char = text[i];
      if (inQuotes) {
        if (char === '"' && text[i + 1] === '"') { field += '"'; i++; }
        else if (char === '"') { inQuotes = false; }
        else { field += char; }
      } else if (char === '"') {
        inQuotes = true;
      } else if (char === ',') {
        row.push(field); field = '';
      } else if (char === '\n') {
        row.push(field); rows.push(row); row = []; field = '';
      } else if (char === '\r') {
        // skip
      } else {
        field += char;
      }
    }
    if (field.length || row.length) { row.push(field); rows.push(row); }
    return rows.filter(r => r.some(cell => cell.trim() !== ''));
  }

  function rowsToObjects(rows) {
    // Google Form dengan "Go to section based on answer" menghasilkan lajur
    // berlabel sama (contoh "Nama" muncul dalam Seksyen Sistem DAN Seksyen
    // Dokumen). Setiap respons hanya isi satu seksyen, jadi ambil nilai
    // bukan-kosong yang pertama sahaja untuk setiap label lajur.
    if (!rows.length) return [];
    const header = rows[0].map(h => h.trim().toLowerCase());
    return rows.slice(1).map(r => {
      const obj = {};
      header.forEach((key, i) => {
        const val = (r[i] || '').trim();
        if (!obj[key]) obj[key] = val;
      });
      return obj;
    });
  }

  function escapeHTML(str) {
    const div = document.createElement('div');
    div.textContent = str || '';
    return div.innerHTML;
  }

  function renderSystems(items) {
    if (!items.length) return;
    const grid = document.getElementById('bento-grid');
    grid.innerHTML = items.map((item, i) => `
      <a href="${escapeHTML(item.pautan) || '#'}" target="_blank" rel="noopener"
         class="card ${i === 0 ? 'card--lg' : 'card--sm'}"
         data-search="${escapeHTML((item.nama + ' ' + item.deskripsi).toLowerCase())}">
        <div class="card-icon">
          <svg width="${i === 0 ? 22 : 20}" height="${i === 0 ? 22 : 20}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${systemIcon}</svg>
        </div>
        <div>
          <h3>${escapeHTML(item.nama)}</h3>
          <p>${escapeHTML(item.deskripsi)}</p>
        </div>
        ${i === 0 ? `<span class="card-link">Buka sistem ${linkArrow}</span>` : ''}
      </a>
    `).join('');
  }

  function renderDocs(items) {
    if (!items.length) return;
    const grid = document.getElementById('doc-grid');
    grid.innerHTML = items.map(item => {
      const kategoriSlug = (item.kategori || '').toLowerCase();
      const docLink = item.fail || item.pautan || '#';
      return `
        <a href="${escapeHTML(docLink)}" target="_blank" rel="noopener"
           class="doc-card"
           data-search="${escapeHTML((item.nama + ' ' + item.deskripsi).toLowerCase())}"
           data-category="${escapeHTML(kategoriSlug)}">
          <div class="doc-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${docIcon}</svg>
          </div>
          <div>
            <h4>${escapeHTML(item.nama)}</h4>
            <p>${escapeHTML(item.deskripsi)}</p>
            ${item.kategori ? `<span class="doc-tag">${escapeHTML(item.kategori)}</span>` : ''}
          </div>
        </a>
      `;
    }).join('');
  }

  function rebindAfterRender() {
    observeReveal(document.querySelectorAll('#bento-grid .reveal'));
    filterDocs();
    applySearch();
  }

  async function loadFromSheet() {
    if (!isConfigured) return;
    try {
      const url = `https://docs.google.com/spreadsheets/d/${CONFIG.SHEET_ID}/gviz/tq?tqx=out:csv&gid=${encodeURIComponent(CONFIG.SHEET_GID)}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Gagal ambil data Sheet: ' + res.status);
      const csvText = await res.text();
      const items = rowsToObjects(parseCSV(csvText));

      const systems = items.filter(it => (it.jenis || '').toLowerCase().startsWith('sistem'));
      const docs = items.filter(it => (it.jenis || '').toLowerCase().startsWith('dokumen'));

      renderSystems(systems);
      renderTabs(docs);
      renderDocs(docs);
      rebindAfterRender();
    } catch (err) {
      console.warn('[Pusat Guru] Tidak dapat memuatkan data dari Google Sheet, kekal papar contoh.', err);
    }
  }

  loadFromSheet();
})();
