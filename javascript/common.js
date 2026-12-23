/* =========================================================
   COMUM A TODAS AS PÁGINAS
   Seletor de tema, efeito animado do cabeçalho, contexto de equipe
   nos links, menu do celular e ano do rodapé.
   ========================================================= */

(function () {
const theme = window.NUCLEO_THEME;                      // só nas páginas do núcleo
const sourceTeam = document.body.dataset.team || '';    // só nas páginas das equipes
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;


/* ---------- efeito animado: estrelas na Órion, circuitos na NEXA ----------
   O tema geral usa só o círculo do CSS (nucleo.css: "forma do núcleo"). */

const MOTIFS = { orion: 'stars', nexa: 'circuit' };

function mountMotif() {
  const host = document.querySelector('main .hero, main .page-head, main .project-hero');
  if (!host || !theme) return;

  const effect = MOTIFS[theme.current];
  const mount = window.NUCLEO_FX && window.NUCLEO_FX[effect];
  host.querySelector('.motif')?.remove();
  if (!mount) return;

  const layer = document.createElement(effect === 'stars' ? 'div' : 'canvas');
  layer.className = effect === 'stars' ? 'motif starfield' : 'motif';
  layer.setAttribute('aria-hidden', 'true');
  host.prepend(layer);
  mount(layer);
}


/* ---------- seletor de tema: tocar no tema ativo volta ao do IFMA ---------- */

const picker = document.querySelector('.theme-picker');

function markChoice() {
  picker.querySelectorAll('[data-theme-choice]').forEach((button) => {
    const { themeChoice } = button.dataset;
    button.setAttribute('aria-pressed', String(themeChoice === theme.current));
    button.title = themeChoice === theme.current ? 'Voltar ao tema do IFMA' : button.getAttribute('aria-label');
  });
}

if (picker && theme) {
  markChoice();
  picker.addEventListener('click', (event) => {
    const button = event.target.closest('[data-theme-choice]');
    if (!button) return;
    const { themeChoice } = button.dataset;

    const change = () => {
      theme.set(themeChoice === theme.current ? 'ifma' : themeChoice);
      markChoice();
      mountMotif();
    };

    if (reduceMotion || !document.startViewTransition) { change(); return; }

    /* a cor nova se abre em círculo a partir do botão */
    const box = button.getBoundingClientRect();
    const root = document.documentElement;
    root.style.setProperty('--shift-x', `${box.left + box.width / 2}px`);
    root.style.setProperty('--shift-y', `${box.top + box.height / 2}px`);
    root.classList.add('theme-shift');
    document.startViewTransition(change).finished.finally(() => root.classList.remove('theme-shift'));
  });
}

mountMotif();


/* ---------- contexto: o tema da equipe acompanha os links internos ---------- */

function updateContext(link) {
  const rawHref = link.getAttribute('href') || '';
  if (!rawHref || rawHref.startsWith('#') || /^(mailto:|tel:|javascript:)/i.test(rawHref)) return;

  const team = sourceTeam || (theme && theme.isTeam(theme.current) ? theme.current : '');

  try {
    const target = new URL(rawHref, window.location.href);
    if (target.origin !== window.location.origin) return;
    if (/\/(index\.html)?$/.test(target.pathname)) return;   // voltar ao núcleo encerra o contexto
    if (team) target.searchParams.set('context', team);
    else target.searchParams.delete('context');
    link.href = target.href;
  } catch (error) {
    /* Links malformados permanecem intactos. */
  }
}

/* na hora do clique, para valer também em links criados depois e após trocar o tema */
['pointerdown', 'click'].forEach((name) => document.addEventListener(name, (event) => {
  const link = event.target instanceof Element && event.target.closest('a[href]');
  if (link) updateContext(link);
}, true));


/* ---------- menu do celular ---------- */

const navToggle = document.querySelector('#nav-toggle');
const mainNav = document.querySelector('#main-nav');

if (navToggle && mainNav) {
  const navLinks = mainNav.querySelectorAll('a');

  function closeMenu() {
    mainNav.classList.remove('open');

    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Abrir menu');
  }


  function toggleMenu() {
    const isOpen = mainNav.classList.toggle('open');

    navToggle.setAttribute(
      'aria-expanded',
      String(isOpen)
    );

    navToggle.setAttribute(
      'aria-label',
      isOpen ? 'Fechar menu' : 'Abrir menu'
    );
  }

  /* pointerup responde ao toque físico sem depender do click sintetizado
     que alguns navegadores móveis atrasam ou descartam. */
  navToggle.addEventListener('pointerup', (event) => {
    if (event.button === 0) {
      event.preventDefault();
      toggleMenu();
    }
  });

  navToggle.addEventListener('click', (event) => {
    /* pointerup já alternou; click detail 0 cobre acionamento pelo teclado. */
    if (event.detail === 0) toggleMenu();
  });


  navLinks.forEach((link) => {
    link.addEventListener('click', closeMenu);
  });


  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMenu();
    }
  });


  /*
   * Se a janela passar novamente para desktop,
   * garante que o menu mobile não fique aberto.
   */
  window.addEventListener('resize', () => {
    if (window.innerWidth > 860) {
      closeMenu();
    }
  });
}


/* =========================================================
   ANO DO FOOTER
   ========================================================= */

const yearElement = document.querySelector('#year');

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
})();
