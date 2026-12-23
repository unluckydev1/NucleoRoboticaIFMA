/* =========================================================
   PÁGINA COMPETIÇÕES: grade de cartões + filtros (equipe, ano, categoria)

   Lê data/data.js (lista "competitions"). Cada cartão leva a
   competicao.html?c=ID. Estado na URL: ?equipe=orion&ano=2025&categoria=sumo
   ========================================================= */

(function () {
  const D = window.NUCLEO_DATA;
  const U = window.NUCLEO_UTIL;
  const F = window.NUCLEO_FILTERS;
  const { el, stagger } = window.NUCLEO_DOM;
  const grid = document.querySelector('#comp-grid');
  const filtersBox = document.querySelector('#filters');
  const noResults = document.querySelector('#no-results');

  if (!D || !U || !F || !grid || !filtersBox) return;

  const comps = U.byYearDesc(D.competitions || []);   // mais recentes primeiro
  const pageSize = U.limitOf('competitionsPageSize', 12);
  let limit = pageSize;
  const cats = D.categories || {};

  /* ---------- cartão: nome, anos, modalidades e integrantes ---------- */

  function card(c) {
    const a = el('article', 'cp-card');
    const cover = c.cover || (U.compImages(c)[0] || {}).src;

    if (cover) {
      const media = el('div', 'cp-media');
      const img = el('img');
      img.src = U.root + cover;
      img.alt = '';
      img.loading = 'lazy';
      img.decoding = 'async';
      media.appendChild(img);
      a.appendChild(media);
    }

    const head = el('div', 'cp-head');
    const title = el('h2');
    const link = el('a', '', c.short || c.name);
    link.href = U.compHref(c);
    link.setAttribute('aria-label', `${c.name}: ver detalhes`);
    title.appendChild(link);
    head.append(title, el('span', 'cp-years', U.compYears(c).join(', ')));
    a.appendChild(head);

    if (c.description) a.appendChild(el('p', 'cp-desc', c.description));

    const names = U.compCategories(c).map((k) => cats[k] || k);
    if (names.length) a.appendChild(el('p', 'cp-cats', `Modalidades: ${names.join(', ')}`));

    U.memberDeck(a, c.teams || c.team, { memberIds: c.members });
    return a;
  }

  const items = comps.map((c) => {
    const node = card(c);
    grid.appendChild(node);
    return { c, node };
  });

  stagger(grid);

  /* "Mostrar mais": a lista cresce de pouco em pouco, em vez de uma parede de cartões */
  const moreBtn = el('button', 'btn btn-ghost list-more-btn', 'Mostrar mais');
  moreBtn.type = 'button';
  moreBtn.hidden = true;
  grid.insertAdjacentElement('afterend', moreBtn);
  moreBtn.addEventListener('click', () => {
    limit += pageSize;
    refresh();
  });

  let matches = [];

  function refresh() {
    matches.forEach(({ node }, i) => { node.hidden = i >= limit; });
    const rest = matches.length - limit;
    moreBtn.hidden = rest <= 0;
    moreBtn.textContent = `Mostrar mais (${Math.max(rest, 0)} ${rest === 1 ? 'restante' : 'restantes'})`;
  }


  /* ---------- filtros ---------- */

  const usedCats = new Set(comps.flatMap(U.compCategories));
  const years = [...new Set(comps.flatMap(U.compYears))].sort().reverse();
  const categoryOptions = new Map();
  Object.entries(cats).filter(([key]) => usedCats.has(key)).forEach(([key, label]) => {
    const value = (D.categoryGroups || {})[key] || key;
    const text = (D.categoryGroupLabels || {})[value] || label;
    if (!categoryOptions.has(value)) categoryOptions.set(value, text);
  });

  const groups = [
    {
      key: 'equipe', label: 'Equipe', all: 'Todas as equipes',
      options: Object.entries(D.teams).map(([v, t]) => ({ v, l: t.name }))
    },
    {
      key: 'ano', label: 'Ano', all: 'Todos os anos',
      options: years.map((y) => ({ v: y, l: y }))
    },
    {
      key: 'categoria', label: 'Modalidade', all: 'Todas as modalidades',
      options: [...categoryOptions].map(([v, l]) => ({ v, l }))
    }
  ];

  F.create(filtersBox, groups, {
    noun: 'competições',
    total: items.length,

    onChange(s) {
      limit = pageSize;
      matches = [];

      items.forEach(({ c, node }) => {
        const ok =
          (!s.equipe || U.toArray(c.teams || c.team).includes(s.equipe)) &&
          (!s.ano || U.compYears(c).includes(s.ano)) &&
          (!s.categoria || U.compCategories(c).some((key) => ((D.categoryGroups || {})[key] || key) === s.categoria));

        node.hidden = true;
        if (ok) matches.push({ c, node });
      });

      refresh();
      if (noResults) noResults.hidden = matches.length > 0;
      return matches.length;
    }
  });
})();
