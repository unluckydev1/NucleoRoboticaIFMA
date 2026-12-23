# Núcleo de Robótica — IFMA Campus Santa Inês

## Onde editar

- **Textos, integrantes, projetos, notícias, competições, conquistas e fotos:** arquivos por assunto em `data/` (guia em `data/README.md`).
- **Aparência das páginas do núcleo (cores, topo, rodapé):** `styles/nucleo.css`.
- **Temas (IFMA, Órion e NEXA):** `javascript/theme.js`.
- **Aparência compartilhada com as equipes:** demais arquivos de `styles/`.
- **Decisões de design e o porquê de cada uma:** `design/DESIGN.md`.
- **Conteúdo fixo e estrutura das páginas:** arquivos HTML na raiz e em `equipes/`.

O site usa páginas compartilhadas. A página de competição recebe `competicao.html?c=id`; a de projeto recebe `projeto.html?p=id`. Ambas consultam os mesmos dados, sem duplicar uma página para cada equipe.

## Conteúdo em `data/`

Há um arquivo para cada lista: `competitions`, `achievements`, `news`, `projects`, `gallery` e `members`. Os campos comuns são:

- `team` para um vínculo com equipe e `teams` para um ou vários vínculos;
- `id` para identificadores estáveis de projetos e competições;
- `image`, `src`, `photo` ou `images` para caminhos de imagem a partir da raiz do site;
- `settings.memberLimit` e `settings.galleryHomeLimit` para os limites exibidos na home e nas páginas de equipe;
- em `teams`, `page`, `logo`, `summary` e `effect` (`"stars"` ou `"circuit"`) montam os painéis da seção Equipes da home.

Competições aceitam `categories`, `year`, `images`, `text` e `members` (IDs de integrantes presentes). O deck de avatares usa os membros das equipes como demonstração quando a competição ainda não tem `members`. Projetos aceitam `category` (`Pesquisa`, `Ensino` ou `Extensão`) e também podem usar `members` para listar participantes específicos. Sem esse vínculo individual, o perfil mostra atividades associadas à equipe como referência. Integrantes usam `level` (`medio` ou `superior`) e `role` (texto ou lista de funções). Seus cartões abrem um perfil ampliado; `description` (ou `bio`), `photos` (lista de caminhos ou objetos `{ src, caption }`) e `socials` (rótulo e URL) são opcionais. Fotos da galeria usam `equipe` (uma equipe ou uma lista), `year`, `src` (foto ampliada) e `thumb` (miniatura de até 720 px de largura); item sem `src` não aparece no site. Notícias aceitam `competition` (ID da competição), que transforma o título em link.

Integrantes com `role` de coordenação ou capitania aparecem primeiro; os demais seguem ordem alfabética pelo nome, em todas as páginas.

Competições e projetos aceitam `sections`: blocos de texto + imagem com layouts variados (`split`, `banner`, `trio`, `mosaic`, `stats`, `text`), renderizados por `javascript/blocos.js` e `styles/blocos.css`. Imagem sem `src` não aparece; o bloco se ajusta e a foto entra quando o caminho for preenchido.

As pastas de fotos podem ser criadas dentro de `assets/` conforme forem necessárias, por exemplo `assets/projetos/` ou `assets/galeria/`.

## Identidade visual e navegação

As páginas do núcleo abrem no tema IFMA. O seletor no topo troca para Órion ou NEXA na hora, sem recarregar, e a escolha fica guardada no navegador.

Sem escolha guardada, o tema acompanha a equipe de onde a pessoa veio: o parâmetro `context` passa pelos links internos e termina ao voltar ao Núcleo. Filtros como `equipe` selecionam dados e não alteram o tema.

As cores do IFMA ficam no início de `styles/nucleo.css`; as das equipes, em `palettes`, em `javascript/theme.js`. Cada tema leva um efeito ao cabeçalho da página: formas da marca do IF no tema geral (`javascript/shapes.js`), estrelas na Órion e circuitos na NEXA. Os intervalos das estrelas cadentes ficam em `--shooting-star-interval` e `--shooting-star-secondary-interval`, dentro de `.starfield` (`styles/base.css`).

Para ajustar o campo de estrelas, edite `STAR_CONFIG` no início de `javascript/stars.js`. Para ajustar os circuitos, edite `CFG` no início de `javascript/circuit.js`. Os dois arquivos expõem `NUCLEO_FX.stars(elemento)` e `NUCLEO_FX.circuit(canvas)`, usados também pelos painéis da home.

## Movimento

- **Abertura:** as fotos se alternam a cada 6 segundos (`hero-progress`, em `styles/nucleo.css`). Para trocar uma foto, edite `.hero-slide` e `.hero-tab` em `index.html`, na mesma ordem.
- **Carrosséis** (notícias, projetos, integrantes, galeria e fotos de competição) passam sozinhos enquanto estão na tela, esperam quando a pessoa usa a lista e têm botão de pausar. Os tempos ficam em `autoPass`, em `javascript/widgets.js`.
- **Entrada em sequência:** listas marcadas com `.seq` mostram um item depois do outro (`javascript/motion.js`).
- **Movimento reduzido:** com a opção ligada no sistema, as animações param e nada troca sozinho.
- **Páginas de listagem** (integrantes, competições, galeria) fazem os itens surgirem em sequência ao abrir. O efeito é `.stagger-in` (`styles/base.css`), aplicado por `NUCLEO_DOM.stagger`.

## Estrutura do projeto

| Arquivo | Responsabilidade |
| --- | --- |
| `index.html` | Home e seções do núcleo |
| `404.html` | Página de endereço inexistente, servida pelo GitHub Pages |
| `integrantes.html`, `competicoes.html`, `conquistas.html`, `galeria.html` | Listagens e filtros |
| `competicao.html`, `projeto.html` | Detalhes dinâmicos |
| `tecnoarte.html` | Site do TecnoArte, aberto em nova aba a partir da página de projeto |
| `assets/tecnoarte/` | Imagens do mangá e marcas usadas pelo site do TecnoArte |
| `equipes/orion/`, `equipes/nexa/` | Páginas próprias das equipes e suas cores |
| `javascript/blocos.js`, `styles/blocos.css` | Blocos `sections` de competições e projetos |
| `javascript/render.js` | Renderização das listas a partir dos dados |
| `javascript/filters.js` | Criação e estado compartilhado dos filtros |
| `javascript/widgets.js` | Bolinhas de navegação, passagem automática, visualizador de imagens e perfil ampliado |
| `javascript/equipes.js`, `styles/equipes.css` | Seção Equipes da home (painéis divididos por diagonal) |
| `javascript/theme.js` | Temas e escolha guardada; carregado no início do `<body>` |
| `javascript/hero.js` | Troca de fotos da abertura |
| `javascript/motion.js` | Entradas em sequência e contagem do placar |
| `javascript/common.js` | Seletor de tema, efeito do cabeçalho, menu e ano do rodapé |
| `styles/nucleo.css` | Identidade das páginas do núcleo; carregado por último |
| `styles/polish.css` | Acabamento comum ao núcleo, à Órion e à NEXA |

## Verificações

Os scripts são JavaScript simples, sem etapa de compilação. Para validar a sintaxe, rode `node --check` nos arquivos de `javascript/` e `data/`. Confira também se os caminhos das imagens preenchidos em `data/` existem dentro da pasta do site.

Para ver o site no computador, rode `python -m http.server` na pasta do projeto e abra `http://localhost:8000`.
