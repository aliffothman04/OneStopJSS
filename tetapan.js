(() => {
  /* ================================================================
     TETAPAN HALAMAN INI - gantikan tiga nilai selepas sediakan
     Google Sheet + Google Form (rujuk README.md).
     ================================================================ */
  const CONFIG = {
    // Google Form -> Send -> ikon link (🔗) -> salin URL biasa
    // (Nota: borang dengan soalan File Upload TIDAK boleh di-embed oleh
    // Google atas sebab keselamatan, jadi ia dibuka dalam tab baharu.)
    FORM_URL: 'https://docs.google.com/forms/d/e/1FAIpQLSehSblknl84v2XY1sp1kfDrupllJM2xPHl21fFkTgig1Bwn5w/viewform',
    // Link biasa Google Sheet (untuk edit/padam entri sedia ada)
    SHEET_EDIT_URL: 'https://docs.google.com/spreadsheets/d/18wW6svwwNnshSKkIFHprcdk8vC9f2a7UyR_JFF3NSSw/edit?gid=749814127#gid=749814127',
    // Kata laluan ringkas - ini BUKAN keselamatan sebenar, sekadar
    // elak orang lain terklik masuk secara tidak sengaja.
    PASSWORD: 'admin123',
  };

  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  const sunIcon = '<circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"></path>';
  const moonIcon = '<path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"></path>';

  function applyTheme(theme) {
    if (theme === 'dark') { root.setAttribute('data-theme', 'dark'); themeIcon.innerHTML = moonIcon; }
    else { root.setAttribute('data-theme', 'light'); themeIcon.innerHTML = sunIcon; }
  }
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'));
  themeToggle.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('theme', next);
  });

  /* ---------------- Gate kata laluan ---------------- */
  const gate = document.getElementById('gate');
  const content = document.getElementById('admin-content');
  const gateForm = document.getElementById('gate-form');
  const gateInput = document.getElementById('gate-input');
  const gateError = document.getElementById('gate-error');

  function unlock() {
    gate.style.display = 'none';
    content.style.display = 'block';
    sessionStorage.setItem('pusatguru-admin-unlocked', '1');

    const isFormConfigured = !CONFIG.FORM_URL.startsWith('GANTI_');
    const isSheetConfigured = !CONFIG.SHEET_EDIT_URL.startsWith('GANTI_');

    const formLink = document.getElementById('form-link');
    if (isFormConfigured) {
      formLink.href = CONFIG.FORM_URL;
    } else {
      formLink.href = '#';
      formLink.addEventListener('click', (e) => {
        e.preventDefault();
        alert('Google Form belum disambungkan. Isi FORM_URL dalam tetapan.js.');
      });
    }

    const sheetLink = document.getElementById('sheet-link');
    if (isSheetConfigured) {
      sheetLink.href = CONFIG.SHEET_EDIT_URL;
    } else {
      sheetLink.href = '#';
      sheetLink.addEventListener('click', (e) => {
        e.preventDefault();
        alert('Google Sheet belum disambungkan. Isi SHEET_EDIT_URL dalam tetapan.js.');
      });
    }
  }

  if (sessionStorage.getItem('pusatguru-admin-unlocked') === '1') {
    unlock();
  }

  gateForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (gateInput.value === CONFIG.PASSWORD) {
      unlock();
    } else {
      gateError.textContent = 'Kata laluan salah. Cuba lagi.';
      gateInput.value = '';
      gateInput.focus();
    }
  });
})();
