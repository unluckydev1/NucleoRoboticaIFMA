/* Carregador organizado por página: mantenha aqui a ordem das dependências. */
(async function () {
  const tag = document.currentScript;
  const root = tag?.dataset.root || '';
  const page = tag?.dataset.page || '';
  const sharedData = [
    'data/teams.js',
    'data/competitions.js',
    'data/achievements.js',
    'data/news.js',
    'data/projects.js',
    'data/gallery.js',
    'data/members.js'
  ];
  const sharedCore = [
    'javascript/dom.js',
    ...sharedData,
    'javascript/widgets.js',
    'javascript/render.js'
  ];
  const pages = {
    notfound: ['javascript/shapes.js', 'javascript/stars.js', 'javascript/circuit.js', 'javascript/common.js'],
    home: ['javascript/shapes.js', 'javascript/stars.js', 'javascript/circuit.js', 'javascript/equipes.js', 'javascript/common.js', 'javascript/hero.js', 'javascript/motion.js'],
    competition: ['javascript/blocos.js', 'javascript/common.js', 'javascript/motion.js', 'javascript/competicao.js'],
    competitions: ['javascript/shapes.js', 'javascript/stars.js', 'javascript/circuit.js', 'javascript/common.js', 'javascript/motion.js', 'javascript/filters.js', 'javascript/competicoes.js'],
    achievements: ['javascript/shapes.js', 'javascript/stars.js', 'javascript/circuit.js', 'javascript/common.js', 'javascript/motion.js', 'javascript/filters.js', 'javascript/conquistas.js'],
    gallery: ['javascript/shapes.js', 'javascript/stars.js', 'javascript/circuit.js', 'javascript/common.js', 'javascript/motion.js', 'javascript/filters.js', 'javascript/galeria.js'],
    members: ['javascript/shapes.js', 'javascript/stars.js', 'javascript/circuit.js', 'javascript/common.js', 'javascript/motion.js', 'javascript/filters.js', 'javascript/integrantes.js'],
    project: ['javascript/shapes.js', 'javascript/stars.js', 'javascript/circuit.js', 'javascript/blocos.js', 'javascript/common.js', 'javascript/motion.js', 'javascript/projeto.js'],
    nexa: ['javascript/common.js', 'javascript/motion.js', 'javascript/circuit.js', 'javascript/carousel.js'],
    orion: ['javascript/common.js', 'javascript/motion.js', 'javascript/stars.js', 'javascript/carousel.js']
  };

  /* async = false: os arquivos baixam ao mesmo tempo e executam na ordem da lista */
  function load(path) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.async = false;
      script.src = `${root}${path}`;
      script.onload = resolve;
      script.onerror = () => reject(new Error(`Não foi possível carregar ${path}`));
      document.body.appendChild(script);
    });
  }

  /* listas que ficaram vazias porque um arquivo não chegou */
  function warnEmptyLists() {
    document.querySelectorAll('[data-list]:empty, #comp-grid:empty, #ach-list:empty, #comp-page:empty').forEach((box) => {
      const note = document.createElement('p');
      note.className = 'load-error';
      note.textContent = 'Não foi possível carregar esta parte. Verifique a conexão e atualize a página.';
      box.appendChild(note);
    });
  }

  const files = page === 'notfound' ? pages.notfound : [...sharedCore, ...(pages[page] || [])];

  document.documentElement.classList.add('is-loading');
  try {
    await Promise.all(files.map(load));
  } catch (error) {
    console.error('Falha ao iniciar os scripts desta página.', error);
    warnEmptyLists();
  } finally {
    document.documentElement.classList.remove('is-loading');
  }
})();
