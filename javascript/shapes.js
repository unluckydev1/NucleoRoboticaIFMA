/* =========================================================
   TEMA GERAL: FORMAS DO IF
   Quadrados arredondados e círculos, as peças da marca do Instituto
   Federal, em uma grade. De tempos em tempos uma peça desliza em linha
   reta para uma casa vazia. As estrelas são da Órion e os circuitos,
   da NEXA.

   Pausa fora da tela; com movimento reduzido, mostra um quadro fixo.
   ========================================================= */

(function () {
  const CFG = {
    cell: 64,              // casa da grade em px
    gap: 8,                // espaço entre as peças
    radius: 10,            // canto, igual ao --r do site
    fill: 0.34,            // fatia da grade ocupada
    slide: 900,            // duração de cada deslize (ms)
    every: 260,            // intervalo entre um deslize e outro (ms)
    colors: ['rgba(255, 255, 255, .07)', 'rgba(255, 255, 255, .13)', 'rgba(86, 184, 107, .30)', 'rgba(86, 184, 107, .48)'],
    red: '#E5383B'
  };
  const MOVES = [[1, 0], [-1, 0], [0, 1], [0, -1]];

  const pick = (list) => list[Math.floor(Math.random() * list.length)];
  const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

  function mountShapes(canvas) {
    const ctx = canvas && canvas.getContext && canvas.getContext('2d');
    if (!ctx) return;

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let cols = 0;
    let rows = 0;
    let pieces = [];
    let taken = new Set();
    let frame = 0;
    let nextMove = 0;

    const key = (x, y) => `${x},${y}`;

    function build() {
      const box = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = box.width;
      canvas.width = Math.round(box.width * dpr);
      canvas.height = Math.round(box.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.ceil(box.width / CFG.cell);
      rows = Math.ceil(box.height / CFG.cell);
      pieces = [];
      taken = new Set();

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          if (Math.random() > CFG.fill) continue;
          taken.add(key(x, y));
          pieces.push({ x, y, fromX: x, fromY: y, start: 0, round: Math.random() < 0.16, outline: Math.random() < 0.28, color: pick(CFG.colors) });
        }
      }

      /* um único círculo vermelho, como na marca, longe do texto */
      const right = pieces.filter((p) => p.x > cols * 0.6 && p.x < cols - 1);
      if (right.length) Object.assign(pick(right), { round: true, outline: false, color: CFG.red });
    }

    function moveOne(now) {
      const piece = pick(pieces);
      if (!piece || now - piece.start < CFG.slide) return;

      const free = MOVES
        .map(([dx, dy]) => [piece.x + dx, piece.y + dy])
        .filter(([x, y]) => x >= 0 && y >= 0 && x < cols && y < rows && !taken.has(key(x, y)));
      if (!free.length) return;

      const [x, y] = pick(free);
      taken.delete(key(piece.x, piece.y));
      taken.add(key(x, y));
      Object.assign(piece, { fromX: piece.x, fromY: piece.y, x, y, start: now });
    }

    function draw(now) {
      const size = CFG.cell - CFG.gap;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.lineWidth = 2;

      pieces.forEach((p) => {
        const t = ease(Math.min(Math.max((now - p.start) / CFG.slide, 0), 1));
        const x = (p.fromX + (p.x - p.fromX) * t) * CFG.cell + CFG.gap / 2;
        const y = (p.fromY + (p.y - p.fromY) * t) * CFG.cell + CFG.gap / 2;

        ctx.beginPath();
        ctx.roundRect(x, y, size, size, p.round ? size / 2 : CFG.radius);
        if (p.outline) { ctx.strokeStyle = p.color; ctx.stroke(); }
        else { ctx.fillStyle = p.color; ctx.fill(); }
      });
    }

    function loop(now) {
      if (now > nextMove) {
        moveOne(now);
        nextMove = now + CFG.every;
      }
      draw(now);
      frame = requestAnimationFrame(loop);
    }

    build();
    draw(Infinity);

    let timer = 0;
    new ResizeObserver(() => {
      if (Math.abs(canvas.getBoundingClientRect().width - width) < 8) return;
      clearTimeout(timer);
      timer = setTimeout(() => { build(); draw(Infinity); }, 200);
    }).observe(canvas);

    if (still) return;
    new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(loop);
    }).observe(canvas);
  }

  window.NUCLEO_FX = Object.assign(window.NUCLEO_FX || {}, { shapes: mountShapes });
})();
