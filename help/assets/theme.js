(function () {
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('zev_theme');
  root.dataset.theme = (savedTheme === 'light' || savedTheme === 'dark') ? savedTheme : 'dark';

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'theme-toggle';

  function syncLabel() {
    const isDark = root.dataset.theme !== 'light';
    const isEn = root.dataset.lang === 'en';
    btn.textContent = isDark
      ? (isEn ? 'Theme: Dark' : 'Тема: Тёмная')
      : (isEn ? 'Theme: Light' : 'Тема: Светлая');
  }

  btn.addEventListener('click', function () {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    localStorage.setItem('zev_theme', root.dataset.theme);
    syncLabel();
  });

  const langBtn = document.getElementById('langBtn');
  if (langBtn) {
    langBtn.addEventListener('click', function () {
      setTimeout(syncLabel, 0);
    });
  }

  syncLabel();
  document.body.appendChild(btn);
})();
