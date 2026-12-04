(function () {
  var root = document.documentElement;
  var savedTheme = localStorage.getItem('zev_theme');
  root.dataset.theme = (savedTheme === 'light' || savedTheme === 'dark') ? savedTheme : 'dark';

  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'theme-toggle';
  // Guarantee bottom-right floating placement even if CSS is cached
  btn.style.position = 'fixed';
  btn.style.right = '18px';
  btn.style.bottom = '18px';
  btn.style.left = 'auto';
  btn.style.top = 'auto';
  btn.style.zIndex = '9999';

  function applyBtnColors() {
    var isDark = root.dataset.theme !== 'light';
    btn.style.background = isDark ? '#161b22' : '#f6f8fa';
    btn.style.color = isDark ? '#e6edf3' : '#1f2328';
    btn.style.border = isDark ? '1px solid #30363d' : '1px solid #d0d7de';
    btn.style.borderRadius = '6px';
    btn.style.padding = '7px 12px';
    btn.style.fontSize = '13px';
    btn.style.fontWeight = '600';
    btn.style.cursor = 'pointer';
  }

  function syncLabel() {
    var isDark = root.dataset.theme !== 'light';
    var isEn = root.dataset.lang === 'en';
    btn.textContent = isDark
      ? (isEn ? 'Theme: Dark' : 'Тема: Тёмная')
      : (isEn ? 'Theme: Light' : 'Тема: Светлая');
    applyBtnColors();
  }

  btn.addEventListener('click', function () {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    localStorage.setItem('zev_theme', root.dataset.theme);
    syncLabel();
  });

  var langBtn = document.getElementById('langBtn');
  if (langBtn) {
    langBtn.addEventListener('click', function () {
      setTimeout(syncLabel, 0);
    });
  }

  syncLabel();
  document.body.appendChild(btn);

  // Move copy buttons out of horizontally scrollable <pre> into a non-overlapping header lane
  document.querySelectorAll('pre').forEach(function (pre) {
    var copyBtn = pre.querySelector('.copy-btn, [data-copy]');
    if (!copyBtn || !pre.parentNode) return;
    var box = document.createElement('div');
    box.className = 'code-box';
    pre.parentNode.insertBefore(box, pre);
    box.appendChild(copyBtn);
    box.appendChild(pre);
  });
})();
