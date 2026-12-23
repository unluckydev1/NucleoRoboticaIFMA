/* =========================================================
   MOVIMENTO (motion.js)
   - marca blocos para entrarem suavemente ao rolar (data-reveal)
   - faz os itens das listas entrarem um a um (.seq)
   - conta os números do placar (data-count)
   - encolhe o cabeçalho depois que a página rola
   O painel de equipes e a abertura têm animação própria.
   ========================================================= */

(function () {
  const root = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- cabeçalho ---------- */
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  if (reduce || !('IntersectionObserver' in window)) return;

  /* a margem enorme no topo conta como visto o que já ficou para trás: quem
     rola depressa ou usa um link interno não encontra blocos vazios ao voltar */
  const PASSED = '100000px 0px';

  /* ---------- listas: um item depois do outro ---------- */
  const once = (node, run, threshold = 0.2) => new IntersectionObserver((entries, io) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    io.disconnect();
    run(node);
  }, { threshold, rootMargin: `${PASSED} 0px 0px` }).observe(node);

  document.querySelectorAll('.news-track, .proj-track, .team-grid, .gal-track, .podium, .score, .purpose, .timeline, .comp-track')
    .forEach((box) => {
      Array.from(box.children).forEach((child, i) => child.style.setProperty('--i', Math.min(i, 8)));
      box.classList.add('seq');
      once(box, () => box.classList.add('seq-on'), 0.12);
    });

  /* ---------- placar: conta de zero até o valor ---------- */
  document.querySelectorAll('[data-count]').forEach((node) => once(node, () => {
    const total = Number(node.dataset.count);
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min((now - start) / 900, 1);
      node.textContent = String(Math.round(total * (1 - (1 - t) ** 3)));
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }));

  /* ---------- entrada ao rolar ---------- */
  const SKIP = '[data-list], .eq-split, .rise, script, style';
  const targets = [];

  document.querySelectorAll('main .section > .wrap, main .section > .wrap > .about-grid').forEach((box) => {
    Array.from(box.children).forEach((node) => {
      if (node.matches(SKIP) || node.classList.contains('about-grid')) return;
      targets.push(node);
    });
  });
  document.querySelectorAll('main .about-grid > *, main .pillars > *, main .cd > *, main .project-layout > *, main .blk-stack > .blk').forEach((n) => targets.push(n));

  const list = Array.from(new Set(targets));
  if (!list.length) return;

  root.classList.add('js-motion');

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const node = entry.target;
      node.classList.add('is-in');
      io.unobserve(node);
      /* terminada a entrada, o elemento volta ao estilo normal (hover livre) */
      window.setTimeout(() => {
        node.removeAttribute('data-reveal');
        node.classList.remove('is-in');
        node.style.removeProperty('--rd');
      }, 1300);
    });
  }, { threshold: 0.12, rootMargin: `${PASSED} -6% 0px` });

  function reveal(node, index = 0, peers = list) {
    if (!node || node.hasAttribute('data-reveal')) return;
    node.setAttribute('data-reveal', '');
    const siblings = node.parentElement ? Array.from(node.parentElement.children).filter((c) => peers.includes(c)) : [];
    node.style.setProperty('--rd', `${Math.min(Math.max(siblings.indexOf(node), index), 4) * 70}ms`);
    io.observe(node);
  }

  list.forEach((node, i) => reveal(node, i));
  window.NUCLEO_MOTION = Object.freeze({
    reveal(container) {
      if (!container) return;
      const dynamic = Array.from(container.matches?.('.blk') ? [container] : [])
        .concat(Array.from(container.querySelectorAll('.blk, .cd-gallery, .cd-text')));
      dynamic.forEach((node, i) => reveal(node, i, dynamic));
    }
  });
})();
