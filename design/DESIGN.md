# Decisões de design

Redesenho de dezembro de 2026. Este arquivo guarda o que foi decidido e por quê, para orientar as próximas mudanças.

## Briefing

- **Tipo de site:** demonstrativo e institucional. A pessoa vem conhecer o núcleo, não comprar nem se cadastrar; por isso não há formulário, e as fotos têm prioridade.
- **Objetivo:** mostrar quem faz robótica no IFMA Campus Santa Inês, o que constrói e o que já conquistou.
- **Público (suposição):** estudantes, famílias, servidores, organizadores de competições e apoiadores, em boa parte pelo celular.
- **Ação principal:** conhecer as equipes. Ação secundária: ver os projetos.
- **Tom:** institucional, direto, jovem.

## Referências

| Site | O que inspirou |
| --- | --- |
| [ThundeRatz](https://thunderatz.org/) (principal) | Foto real grande na abertura e robôs como protagonistas |
| [RioBotz](https://www.riobotz.com/about) | Pessoas trabalhando no laboratório como imagem da equipe |
| [Brainbots](https://brainbots.com.br/) | Resultados perto do topo |
| [IFMA Campus Santa Inês](https://santaines.ifma.edu.br/) | Assinatura "instituto, nome, campus", faixa de menu verde-escura, manchete com lista e rodapé em colunas |

**Direção:** a estrutura e as cores vêm do IFMA; a parte moderna vem de foto grande, tipografia forte e espaço. Nenhum texto ou imagem foi copiado das referências.

## Tokens

Ficam no início de `styles/institucional.css`.

- **Cor:** branco e verde claro no fundo, verde do IFMA `#1F7A33` como destaque, verde-escuro `#0F4A1E` nas faixas. Vermelho só em datas e no item ativo do menu.
- **Fonte:** Open Sans nas páginas do núcleo. Rajdhani aparece só no painel das equipes.
- **Raio:** 6 px. **Borda:** 1 px. **Sombra:** só em janelas que abrem por cima da página.

## O que existe e o que saiu

### Removido

| Elemento | Motivo |
| --- | --- |
| Seletor manual de tema | Bolinhas sem rótulo, recarregava a página e guardava um estado difícil de desfazer |
| Carrosséis que andavam sozinhos | Tiravam o conteúdo da tela durante a leitura |
| Rótulo acima de cada título | Repetia o que o título já dizia |
| Brilhos, círculos tracejados e texturas | Enfeite sem função |
| Sombras em cartões parados | A borda já separa |
| Numerais 01 e 02 nas equipes | Sugeriam uma ordem que não existe |
| Selo de função sobre o avatar | A função já está escrita ao lado |
| Quadros vazios no lugar de fotos | Davam aparência de site inacabado |

### Mudado

| Elemento | Como ficou |
| --- | --- |
| Botões | Um principal e um secundário por área; o resto é link com seta |
| Menu | A mesma ordem em todas as páginas |
| Notícias | Uma manchete e uma lista, com link para a competição |
| Conquistas | Colocação em destaque, logo depois das notícias |
| Hover | Só muda a cor da borda; nada sobe |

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
