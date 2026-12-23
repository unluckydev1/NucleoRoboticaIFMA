# Decisões de design

Redesenho de dezembro de 2026. Este arquivo guarda o que foi decidido e por quê, para orientar as próximas mudanças.

## Briefing

- **Tipo de site:** demonstrativo e institucional. A pessoa vem conhecer o núcleo, não comprar nem se cadastrar; por isso não há formulário, e as fotos têm prioridade.
- **Objetivo:** mostrar quem faz robótica no IFMA Campus Santa Inês, o que constrói e o que já conquistou.
- **Público (suposição):** estudantes, famílias, servidores, organizadores de competições e apoiadores, em boa parte pelo celular.
- **Ação principal:** conhecer as equipes. Ação secundária: ver os projetos.
- **Tom:** moderno, fluido, sério.

**Correção de rumo (22/12/2026):** a primeira versão ficou institucional demais, parecida com um portal. O retorno foi trazer de volta temas, carrosséis e animações em sequência, com movimento fluido e formas rígidas de cantos arredondados. O que segue descreve a versão atual.

## Referências

| Site | O que inspirou |
| --- | --- |
| [ThundeRatz](https://thunderatz.org/) (principal) | Foto real grande na abertura e robôs como protagonistas |
| [RioBotz](https://www.riobotz.com/about) | Pessoas trabalhando no laboratório como imagem da equipe |
| [Brainbots](https://brainbots.com.br/) | Resultados perto do topo |
| [IFMA Campus Santa Inês](https://santaines.ifma.edu.br/) | Assinatura "instituto, nome, campus", faixa de menu verde-escura, manchete com lista e rodapé em colunas |

**Direção:** o IFMA aparece na cor, na marca e no nome do campus. O resto é de equipe de robótica: movimento fluido sobre formas firmes. Nenhum texto ou imagem foi copiado das referências.

## Forma e tokens

Ficam no início de `styles/nucleo.css`.

- **Forma:** linhas retas, cantos de 10 px e uma diagonal reta na abertura, a mesma que divide o painel das equipes. Sem círculos decorativos nem curvas soltas.
- **Cor:** verde do IFMA `#1F7A33`, verde-escuro `#0F4A1E` nas faixas, vermelho em traços e datas. Órion e NEXA trocam a paleta inteira.
- **Fonte:** Rajdhani nos títulos, a mesma das equipes; Inter nos textos.
- **Sombra:** só no cartão sob o mouse e em janelas por cima da página.

## Movimento

| Onde | O que acontece | Por quê |
| --- | --- | --- |
| Abertura | Título, texto e botões entram em sequência; quatro fotos se alternam | Mostra pessoas e robôs logo na primeira tela |
| Cabeçalhos | Formas da marca do IF no tema geral, estrelas na Órion, circuitos na NEXA | Cada tema tem uma linguagem só dele |
| Listas | Um item entra depois do outro | Conduz a leitura |
| Conquistas | O placar conta até o total real | Dá peso aos resultados |
| Competições | Letreiro contínuo | Mostra todas em uma faixa |
| Temas | A cor nova se abre a partir do botão | Mostra o efeito da escolha |

**Limites:** fotos e carrosséis têm botão de pausar; o letreiro para com o mouse ou o foco; tudo respeita o movimento reduzido.

## O que existe e o que saiu

### Voltou, melhorado

| Elemento | Antes | Agora |
| --- | --- | --- |
| Seletor de tema | Bolinhas sem nome; recarregava a página | Três opções com nome, troca na hora |
| Carrosséis automáticos | Sem como parar | Botão de pausar; esperam durante o uso |
| Cartões que sobem no hover | Um efeito para cada tipo | O mesmo efeito em todos |

### Removido

| Elemento | Motivo |
| --- | --- |
| Quadros vazios no lugar de fotos | Davam aparência de site inacabado |
| Rótulo acima de cada título | Repetia o que o título já dizia |
| Círculos e texturas de fundo | As formas da marca do IF fazem esse papel com sentido |
| Numerais 01 e 02 nas equipes | Sugeriam uma ordem que não existe |

### Mantido

Identidade das páginas da Órion e da NEXA, tema da equipe durante a navegação, divisão diagonal das equipes, filtros, ampliação de fotos, perfil de integrante e mapa.

## Robustez

- **404:** `404.html` com caminho para o início e para os projetos.
- **Carregando:** as áreas de lista reservam altura até os dados chegarem.
- **Falha de rede ou sem JavaScript:** aparece um aviso no lugar da lista.
- **Sem foto:** o bloco se reorganiza, sem quadro vazio.
- **Acessibilidade:** link para pular ao conteúdo, foco visível, menu e fotos pelo teclado, movimento reduzido respeitado.

## Conteúdo que falta

- Fotos das quatro notícias. A foto disponível da OBR é da equipe Saiph em 2025, então não foi usada na notícia da Rígel.
- Fotos de sete eventos já cadastrados em `data/gallery.js`, que só aparecem quando `src` for preenchido.
- Fotos dos blocos de competição que ainda não têm imagem.
- Fotos dos integrantes que aparecem só com as iniciais.
