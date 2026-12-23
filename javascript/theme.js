/* =========================================================
   TEMAS (carregar no início do <body>, antes de qualquer conteúdo,
   para a página já nascer na cor certa)

   ifma   formas; padrão, definido em styles/nucleo.css
   orion  estrelas
   nexa   circuitos

   A escolha no seletor vale para todo o site e fica guardada no
   navegador. Sem escolha, o tema acompanha a equipe de onde a pessoa
   veio (?context=orion). NUCLEO_THEME.set(id) troca sem recarregar e
   avisa com o evento "nucleo:theme".
   ========================================================= */

window.NUCLEO_THEME = (function () {
  const KEY = 'nucleo-theme-fixed';
  const palettes = {
    orion: {
      '--bg': '#050A1F', '--bg-2': '#080F2A', '--bg-3': '#0D1833', '--card-hover': '#101E3C',
      '--bg-rgb': '5, 10, 31', '--ink': '#FFFFFF', '--muted': '#AAB6C8', '--on-accent': '#FFFFFF',
      '--accent': '#2E5A88', '--accent-2': '#9DB4D0', '--accent-dim': '#1D3D61', '--accent-soft': '#9DB4D0',
      '--accent-rgb': '46, 90, 136', '--accent-2-rgb': '157, 180, 208', '--shadow-rgb': '0, 0, 0',
      '--line': '#1C3154'
    },
    nexa: {
      '--bg': '#08090C', '--bg-2': '#0E1015', '--bg-3': '#13161C', '--card-hover': '#181C24',
      '--bg-rgb': '8, 9, 12', '--ink': '#FFFFFF', '--muted': '#A9AFBD', '--on-accent': '#08090C',
      '--accent': '#86D011', '--accent-2': '#A3E635', '--accent-dim': '#3F5E12', '--accent-soft': '#A3E635',
      '--accent-rgb': '134, 208, 17', '--accent-2-rgb': '163, 230, 53', '--shadow-rgb': '0, 0, 0',
      '--line': '#282D38'
    }
  };
  const isTeam = (id) => Object.prototype.hasOwnProperty.call(palettes, id);

  function stored() {
    try { return window.localStorage.getItem(KEY) || ''; } catch (error) { return ''; }
  }

  function store(id) {
    try { window.localStorage.setItem(KEY, id); } catch (error) { /* sem armazenamento, vale só nesta página */ }
  }

  let current = 'ifma';

  function paint(id) {
    const style = document.documentElement.style;
    Object.keys(palettes.orion).forEach((name) => style.removeProperty(name));
    current = isTeam(id) ? id : 'ifma';

    if (current === 'ifma') {
      delete document.body.dataset.contextTeam;
      return;
    }
    document.body.dataset.contextTeam = current;
    Object.entries(palettes[current]).forEach(([name, value]) => style.setProperty(name, value));
  }

  function set(id) {
    store(id);
    paint(id);
    document.dispatchEvent(new CustomEvent('nucleo:theme', { detail: current }));
  }

  const context = new URLSearchParams(window.location.search).get('context');
  paint(stored() || context);

  return Object.freeze({ isTeam, set, get current() { return current; } });
})();
