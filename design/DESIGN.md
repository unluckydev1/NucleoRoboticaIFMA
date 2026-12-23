# Decisões de design

Redesenho de dezembro de 2026. Este arquivo guarda o que foi decidido e por quê, para orientar as próximas mudanças.

## Briefing

- **Tipo de site:** demonstrativo e institucional. A pessoa vem conhecer o núcleo, não comprar nem se cadastrar; por isso não há formulário, e as fotos têm prioridade.
- **Objetivo:** mostrar quem faz robótica no IFMA Campus Santa Inês, o que constrói e o que já conquistou.
- **Público (suposição):** estudantes, famílias, servidores, organizadores de competições e apoiadores, em boa parte pelo celular.
- **Ação principal:** conhecer as equipes. Ação secundária: ver os projetos.
- **Tom:** moderno, fluido, sério.

**Correções de rumo (22/12/2026):**

1. A primeira versão ficou institucional demais, parecida com um portal. Voltaram temas, carrosséis e animações em sequência.
2. A segunda ficou poluída: fotos alternadas, letreiro, placar, peças animadas e muitos botões. O retorno foi que as formas antigas e menos botões eram mais limpos. O que segue descreve a versão atual.

## Referências

| Site | O que inspirou |
| --- | --- |
| [ThundeRatz](https://thunderatz.org/) (principal) | Foto real grande na abertura e robôs como protagonistas |
| [RioBotz](https://www.riobotz.com/about) | Pessoas trabalhando no laboratório como imagem da equipe |
| [Brainbots](https://brainbots.com.br/) | Resultados perto do topo |
| [IFMA Campus Santa Inês](https://santaines.ifma.edu.br/) | Assinatura "instituto, nome, campus", faixa de menu verde-escura, manchete com lista e rodapé em colunas |

**Direção:** fundo claro, muito espaço, uma forma e uma ação por tela.

## O que as referências ensinam

| Referência | O que se vê | O que foi aplicado |
| --- | --- | --- |
| ThundeRatz (principal) | Primeira tela só com a marca sobre uma foto; menu de 6 itens | Abertura com nome, uma frase e um botão; menu de 6 itens |
| RioBotz | Fundo branco, texto ao lado de foto real; missão, visão e valores sem caixas | Seção do núcleo com uma foto e três colunas simples |
| Brainbots | Resultados em lista com linhas finas | Conquistas em lista, sem caixas |

Nenhum texto ou imagem foi copiado.

## Forma e tokens

Ficam no início de `styles/nucleo.css`.

- **Forma:** um círculo grande e suave na abertura, repetido menor nos cabeçalhos internos. O resto são linhas retas e cantos de 10 px.
- **Cor:** verde do IFMA `#1F7A33` no topo, `#0F4A1E` no rodapé e nos títulos, vermelho em traços e datas. Órion e NEXA trocam a paleta inteira.
- **Fonte:** Rajdhani nos títulos, a mesma das equipes; Inter nos textos.
- **Links em destaque:** contorno fino e seta em um quadrado que se preenche (`.list-more`, `.eq-cta`, `.back-link`, `.project-back`, em `styles/polish.css`). Texto solto com seta não parecia clicável. O botão cheio fica só para a ação principal.
- **Sombra:** só no cartão sob o mouse e em janelas por cima da página.

## Movimento

| Onde | O que acontece |
| --- | --- |
| Abertura | Título, frase e botão entram em sequência; o círculo se move devagar |
| Listas | Um item entra depois do outro |
| Carrosséis | Passam sozinhos até a pessoa assumir o controle |
| Temas | A cor nova se abre a partir do botão; estrelas na Órion, circuitos na NEXA |

Tudo respeita o movimento reduzido.

## O que saiu, e por quê

| Elemento | Motivo |
| --- | --- |
| Fotos alternadas e seus cinco botões | Disputavam atenção com o título |
| Segundo botão da abertura | Uma ação principal basta |
| Peças animadas da marca do IF | Muitas formas pequenas atrás do texto |
| Letreiro de competições | Movimento constante; os nomes em linha dizem o mesmo |
| Placar de pódios em caixas | Repetia o que a lista já mostra |
| Botões de pausar | O carrossel para quando a pessoa o usa |
| Setas da galeria na home | Arraste e bolinhas bastam |
| Início e Notícias no menu | A marca leva ao início; as notícias estão na home |
| Botão IFMA no seletor | Tocar no tema ativo já volta |
| Quadros vazios e rótulos acima dos títulos | Aparência de inacabado e repetição |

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
