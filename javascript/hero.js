/* =========================================================
   ABERTURA DA HOME
   As fotos se alternam; cada uma tem um botão com barra de progresso.
   O tempo vem da animação da barra (nucleo.css: hero-progress): quando
   ela termina, entra a próxima foto. Com movimento reduzido não há
   animação, então as fotos só trocam pelo botão.
   ========================================================= */

(function () {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  const slides = Array.from(hero.querySelectorAll('.hero-slide'));
  const tabs = Array.from(hero.querySelectorAll('.hero-tab'));
  const pause = hero.querySelector('.hero-pause');

  /* só a primeira foto pesa na abertura; as outras chegam depois */
  slides.forEach((img) => { if (img.dataset.src) img.src = img.dataset.src; });

  function show(index) {
    slides.forEach((img, i) => img.classList.toggle('is-on', i === index));
    tabs.forEach((tab, i) => {
      tab.classList.toggle('is-on', i === index);
      tab.setAttribute('aria-pressed', String(i === index));
    });
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => show(i));
    tab.addEventListener('animationend', () => show((i + 1) % slides.length));
  });

  pause.addEventListener('click', () => {
    const paused = hero.classList.toggle('is-paused');
    pause.classList.toggle('is-paused', paused);
    pause.setAttribute('aria-label', paused ? 'Retomar a troca de fotos' : 'Pausar a troca de fotos');
  });

  hero.classList.add('is-ready');
  show(0);
})();
