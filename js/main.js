// Memorário de Uberlândia — página inicial
// Slider do hero + animações de entrada ao rolar

(function () {
  'use strict';

  // ------------------------------------------------------------------
  // Hero slider
  // ------------------------------------------------------------------
  var slides = document.querySelectorAll('#hero-slides .hero__slide');
  var dots = document.querySelectorAll('#hero-dots .hero__dot');
  var INTERVALO = 5500;
  var atual = 0;
  var timer = null;

  function mostrarSlide(indice) {
    atual = indice;
    slides.forEach(function (slide, i) {
      slide.classList.toggle('is-active', i === indice);
    });
    dots.forEach(function (dot, i) {
      dot.classList.toggle('is-active', i === indice);
    });
  }

  function proximoSlide() {
    mostrarSlide((atual + 1) % slides.length);
  }

  function iniciarTimer() {
    if (timer) clearInterval(timer);
    timer = setInterval(proximoSlide, INTERVALO);
  }

  if (slides.length > 0) {
    dots.forEach(function (dot, i) {
      dot.addEventListener('click', function () {
        mostrarSlide(i);
        iniciarTimer(); // reinicia a contagem ao escolher manualmente
      });
    });
    iniciarTimer();
  }

  // ------------------------------------------------------------------
  // Animações de entrada (elementos com [data-anim])
  // ------------------------------------------------------------------
  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll('[data-anim]').forEach(function (el) {
    observer.observe(el);
  });
})();
