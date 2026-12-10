/* Natasha Morini — small helpers: phone menu, image sliders, pop-up image viewer. */
(function () {
  // Phone menu
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Image sliders
  document.querySelectorAll('.slider').forEach(function (slider) {
    var imgs = slider.querySelectorAll('.slider-track > img');
    var i = 0;
    function show(n) {
      i = (n + imgs.length) % imgs.length;
      imgs.forEach(function (img, k) {
        img.classList.toggle('is-active', k === i);
        if (Math.abs(k - i) <= 1) img.loading = 'eager';
      });
    }
    show(0);
    var prev = slider.querySelector('.slider-prev');
    var next = slider.querySelector('.slider-next');
    if (imgs.length < 2) { prev.remove(); next.remove(); return; }
    prev.addEventListener('click', function () { show(i - 1); });
    next.addEventListener('click', function () { show(i + 1); });
    var x0 = null;
    slider.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    slider.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) show(dx < 0 ? i + 1 : i - 1);
      x0 = null;
    });
  });

  // Pop-up image viewer for images marked data-zoom
  document.addEventListener('click', function (e) {
    var img = e.target.closest('img[data-zoom]');
    if (img) {
      var box = document.createElement('div');
      box.className = 'lightbox';
      var big = document.createElement('img');
      big.src = img.currentSrc || img.src;
      big.alt = img.alt;
      box.appendChild(big);
      document.body.appendChild(box);
      return;
    }
    var open = e.target.closest('.lightbox');
    if (open) open.remove();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { var b = document.querySelector('.lightbox'); if (b) b.remove(); }
  });
})();
