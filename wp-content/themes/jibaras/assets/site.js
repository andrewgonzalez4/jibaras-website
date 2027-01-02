(function () {
  var button = document.querySelector('.theme-button');
  if (!button) return;
  var root = document.documentElement;

  function show() {
    button.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
  }
  button.addEventListener('click', function () {
    var theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = theme;
    try { localStorage.setItem('jibaras-theme', theme); } catch (e) {}
    show();
  });
  show();
  button.hidden = false;
})();

(function () {
  var wall = document.querySelector('.stickers');
  if (!wall) return;

  var top = 10;
  wall.querySelectorAll('.sticker').forEach(function (sticker) {
    var x = 0, y = 0, startX = 0, startY = 0, dragging = false;
    sticker.querySelector('img').draggable = false;

    sticker.addEventListener('pointerdown', function (event) {
      dragging = true;
      startX = event.clientX - x;
      startY = event.clientY - y;
      sticker.style.zIndex = ++top;
      sticker.classList.add('is-held');
      sticker.setPointerCapture(event.pointerId);
    });
    sticker.addEventListener('pointermove', function (event) {
      if (!dragging) return;
      x = event.clientX - startX;
      y = event.clientY - startY;
      sticker.style.translate = x + 'px ' + y + 'px';
    });
    ['pointerup', 'pointercancel'].forEach(function (name) {
      sticker.addEventListener(name, function () {
        dragging = false;
        sticker.classList.remove('is-held');
      });
    });
  });
  wall.classList.add('is-ready');
})();
