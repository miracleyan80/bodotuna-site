/* スマホ・タブレット用メニューの開閉（全ページ共通） */
(function () {
  var btn = document.querySelector('.menu-toggle');
  var list = document.querySelector('.nav-links');
  if (!btn || !list) return;
  list.id = list.id || 'site-menu';
  btn.type = 'button';
  btn.setAttribute('aria-controls', list.id);
  function set(open) {
    list.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
    btn.textContent = open ? '✕' : '☰';
  }
  set(false);
  btn.addEventListener('click', function () { set(!list.classList.contains('open')); });
  list.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
  document.addEventListener('click', function (e) { if (!e.target.closest('.nav')) set(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && list.classList.contains('open')) { set(false); btn.focus(); }
  });
})();
