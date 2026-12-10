document.querySelectorAll('[data-carousel]').forEach(function (box) {
  var slides = box.querySelectorAll('img');
  var i = 0;
  function show(n) {
    slides[i].hidden = true;
    i = (n + slides.length) % slides.length;  // wraps around, same as Python's %
    slides[i].hidden = false;
  }
  var prev = box.querySelector('.prev');
  var next = box.querySelector('.next');
  if (prev) prev.addEventListener('click', function () { show(i - 1); });
  if (next) next.addEventListener('click', function () { show(i + 1); });
});