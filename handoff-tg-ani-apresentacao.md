# Handoff: apresentação do TG "Ani אֲנִי" para a banca

Data: 01/12/2026. Autores: Matheus Faria de Souza Junior (GitHub `omatheusfaria`) e Miguel Kelton Rocha. Orientador: Prof. Me. Leonardo Henrique Raiz.

> **Antes de começar:** leia este arquivo inteiro e carregue as skills listadas na seção 3. Trabalhe **uma etapa por vez** (seção 5) e pare no fim de cada uma para o autor aprovar.

## 0. Data da banca

**Sábado, 5 de dezembro de 2026, às 9h.** Orientador: Leonardo. Examinadores: Alexandre e Adriano (nomes como estão na escala da Fatec, sem sobrenome). A banca seguinte no mesmo dia começa às 10h, então apresentação e perguntas cabem em menos de uma hora.

Como há poucos dias, as etapas ficam assim:

| Dia | Etapas |
|---|---|
| Qua, 2/12 | 0 (decisões), 1 (roteiro) e 2 (conteúdo, em três blocos) |
| Qui, 3/12 | 3 (visual) e 4 (montagem, em três blocos) |
| Sex, 4/12 | 5 (mídia e vídeo da demonstração), 6 (fechamento e PDF) e ensaio cronometrado com os dois autores |
| Sáb, 5/12 | Chegar antes, testar o .pptx, o PDF e o vídeo no computador da sala |

## 1. Objetivo

Montar a apresentação do TG para a banca, em **PowerPoint (.pptx)**, a partir do texto já aprovado. A apresentação resume o TG; ela **não muda o TG**. O `tg-ani.md` não é editado nesta tarefa.

## 2. Estado do projeto (o que já está pronto)

- **Texto do TG:** completo e aprovado pelo orientador. A fonte é o `tg-ani.md`, na raiz do repositório `omatheusfaria/Ani` (pasta local `C:\Users\lampe\Ani`). O documento final é o `entrega/TG-Ani.docx` / `entrega/TG-Ani.pdf`.
- **Revisões concluídas:**
  - revisão de estilo pedida em 12/11;
  - capa com os dois autores e o nome do orientador;
  - diagramas na orientação de página certa;
  - citações acrescentadas nas afirmações sem referência (commits de `fa1bab3` a `86fefdb`).
- **Números que a apresentação usa** (conferir sempre no `tg-ani.md`, nunca de memória):
  - 31 RF, 6 RNF, 8 RN e 17 casos de uso;
  - protótipo do início do Ato I, com cerca de 10 min, feito em Three.js e rodando no navegador;
  - atendimento dos requisitos: 14 RF integralmente, 7 em parte e 10 fora do protótipo;
  - esforço do jogo completo: 2.851 horas, pelo método de Pontos de Caso de Uso;
  - proposta comercial: R$ 189.999,70 mais US$ 100 de publicação, em 8 meses.
- **Imagens disponíveis:**
  - diagramas (Figuras 1 a 9): `entrega/figuras/fig01…fig09` e `docs/bpmn/ani-bpmn.png`. Os originais `.drawio` estão em `docs/`;
  - capturas do protótipo (Figuras 10 a 25): `docs/capturas/fig10…fig25`;
  - protótipo jogável: código em `jogo/`, publicado no GitHub Pages.
- **Modelo de slides da Fatec:** `entrega/apresentacao/modelo/tg-modelo-slides-v20220607.ppt` (formato antigo, original da Fatec). Ao lado está uma cópia convertida para .pptx pelo LibreOffice (`…-convertido.pptx`). O ideal é o autor abrir o .ppt no PowerPoint e salvar como `tg-modelo-slides-v20220607.pptx`, que fica mais fiel; até lá, use a cópia convertida. Detalhes do modelo na seção 6.

## 3. Ferramentas

**Onde trabalhar:** numa sessão do **Claude Desktop** com a pasta `C:\Users\lampe\Ani` conectada. É lá que a skill `pptx` está disponível. Se a sessão for no Claude Code (VS Code), abra o OmniRoute antes. Confira também se a skill `pptx` aparece na lista; se não aparecer, gere o .pptx pelo Claude Desktop. Os ajustes finos podem ser feitos dentro do PowerPoint, com o Claude for PowerPoint.

| Ferramenta | Para quê |
|---|---|
| Skill `tg-ani-documentacao` | Canon do projeto: grafias, atos, protagonista, Unreal × protótipo em Three.js. Carregar antes de escrever qualquer slide. |
| Skill `apresentacao-banca-tg-ani` | Regras da apresentação: estrutura, limite de texto por slide, de onde tirar cada número, modelo da Fatec e conferências. Já está salva; em caso de diferença com este handoff, vale o handoff, que é mais recente. |
| Skill `pptx` | Gerar e editar o arquivo .pptx e renderizar os slides em imagem para conferir. |
| Skill `pdf-reading` | Ler o `entrega/TG-Ani.pdf` quando precisar da versão paginada. |
| Agente `revisor-slides-tg` (`.claude/agents/`) | Revisor que só lê: confere números, canon, citações e excesso de texto nos slides. Rodar no fim das etapas 4 e 6. O arquivo foi criado em `docs/apresentacao/revisor-slides-tg.md`; se ainda não estiver em `.claude/agents/`, peça ao autor para movê-lo, porque a pasta `.claude` não aceita escrita remota. |
| Agente `revisor-tg` (`.claude/agents/`) | Já existente. Só se surgir dúvida de consistência no próprio TG. |

## 4. Arquivos desta tarefa

| O quê | Onde | Observação |
|---|---|---|
| Roteiro (lista de slides, mensagem e tempo) | `docs/apresentacao/roteiro.md` | Versionado |
| Conteúdo dos slides e notas do apresentador | `docs/apresentacao/conteudo.md` | Versionado; é a fonte do .pptx, como o `tg-ani.md` é a fonte do .docx |
| Apresentação | `entrega/apresentacao/TG-Ani-banca.pptx` | `entrega/` não é versionada |
| PDF de segurança | `entrega/apresentacao/TG-Ani-banca.pdf` | Exportado do PowerPoint |
| Vídeo da demonstração | `entrega/apresentacao/demo.mp4` | Gravado pelo autor |

**Regra principal:** o texto dos slides nasce no `conteudo.md`, que o autor aprova. Edições feitas direto no .pptx devem voltar para o `conteudo.md`, como já se faz com o .docx.

## 5. Plano em etapas

Cada etapa termina com uma entrega e uma parada para aprovação. Faça um commit por etapa (só dos `.md`).

| Etapa | O que fazer | Entrega | Parada |
|---|---|---|---|
| 0. Decisões | Conferir com o autor os pontos ainda abertos da seção 7 (demonstração e divisão da fala têm proposta pronta) | Respostas registradas no topo do `roteiro.md` | Autor responde |
| 1. Roteiro | Lista de slides: título, mensagem principal em uma frase, seção/quadro/figura do TG de origem, tempo previsto e quem fala (Matheus ou Miguel) | `roteiro.md` | Autor aprova a ordem e o tempo |
| 2. Conteúdo | Texto de cada slide (título e até 3 a 5 itens curtos) e notas do apresentador, em blocos: slides 1–7, 8–13, 14–fim | `conteudo.md`, um bloco por vez | Autor aprova cada bloco |
| 3. Visual | Partir do modelo da Fatec (seção 6), sem mexer no cabeçalho de logos. Definir tamanhos de fonte e o uso das duas cores de apoio. Montar 3 slides de amostra: capa, slide de texto e slide de diagrama | `TG-Ani-banca.pptx` com 3 slides e as imagens renderizadas | Autor aprova o visual |
| 4. Montagem | Gerar o .pptx completo **por bloco**, renderizar e conferir cada bloco antes do próximo. Rodar o `revisor-slides-tg` | .pptx completo e relatório do revisor | Autor revisa |
| 5. Mídia | Recortar ou ampliar os diagramas que ficarem ilegíveis; inserir as capturas; preparar o slide da demonstração (vídeo principal e link do jogo para mostrar ao vivo, se pedirem) | .pptx atualizado e `demo.mp4` | Autor confere legibilidade |
| 6. Fechamento | Slides reserva com perguntas prováveis da banca; revisão final com o `revisor-slides-tg`; exportar o PDF de segurança; cronometrar um ensaio | .pptx final, PDF e tempo medido | Autor aprova |

## 6. Regras da apresentação

- **Não inventar.** Todo número, nome e afirmação vem do `tg-ani.md`. Se algo não estiver lá, pergunte ao autor.
- **Canon:**
  - Ani אֲנִי, com niqqud no slide de capa;
  - protagonista mulher de cerca de 24 anos;
  - cinco atos: Zapffe; Mainländer/Bahnsen; Wabi-Sabi; Mono no Aware/Ikigai; Yugen;
  - "diário de memórias";
  - o jogo completo é em Unreal Engine 5.4.4 com C++; o protótipo é em Three.js no navegador. Os diagramas modelam o jogo completo.
- **Pouco texto:** título que diga a mensagem; no máximo 5 itens curtos por slide; nada de parágrafos. O que for falado vai para as notas do apresentador.
- **Estilo**, o mesmo pedido pelo orientador para o texto:
  - linguagem direta;
  - sem negrito ou aspas de ênfase;
  - sem frases de efeito;
  - sem "não apenas… mas".
- **Figuras:**
  - todo diagrama leva legenda curta e "Fonte: Autor";
  - diagrama grande ganha um slide só para ele ou um recorte ampliado da parte comentada;
  - texto da figura legível no fundo da sala, com cerca de 18 pt equivalentes no mínimo.
- **Citações:** a apresentação mostra só as citações essenciais, no formato do TG (por exemplo, "(PRESSMAN; MAXIM, 2016)"). Um slide final de referências traz só as obras citadas nos slides.
- **Modelo da Fatec** (`tg-modelo-slides-v20220607`), que vale para todos os slides:
  - formato 16:9 (33,87 × 19,05 cm), fundo branco;
  - cabeçalho fixo no slide mestre: logo da Fatec Franca à esquerda e logos do Centro Paula Souza e do Governo do Estado à direita (de 0,66 a 3,5 cm do topo). Não mover, não cobrir e não recolorir;
  - conteúdo abaixo de 3,6 cm do topo, com margem lateral de 1,7 cm;
  - fonte Arial, texto em preto. O modelo não traz cores de destaque. Se precisar de uma, use as dos próprios logos: azul-ardósia `#415561` (Fatec) e vermelho `#B01419` (CPS), com moderação;
  - o modelo tem só um layout ("Default"): os slides de conteúdo são o slide 2 do modelo (cabeçalho e área em branco) com título e conteúdo colocados por cima.
- **Capa**, que segue o slide 1 do modelo, centralizada, em Arial preto:
  - FACULDADE DE TECNOLOGIA DE FRANCA / "Dr. THOMAZ NOVELINO" (18 pt, negrito);
  - nomes dos autores no lugar de "XXXX": Matheus Faria de Souza Junior e Miguel Kelton Rocha (18 pt);
  - título do TG: ANI אֲנִי (18 pt, negrito). O trabalho não tem subtítulo: a linha de subtítulo do modelo ("Estudo de caso em uma empresa de Franca, SP") é apagada, e o rótulo "TÍTULO DO TRABALHO DE GRADUAÇÃO:" é trocado pelo próprio título;
  - Orientador: Prof. Me. Leonardo Henrique Raiz (14 pt; só o rótulo em negrito);
  - FRANCA/SP (16 pt, negrito);
  - data da banca, no formato "XX DE XXXX DE XXXX" (16 pt, negrito).
  O modelo não tem a linha do curso; não acrescentar.

**Orientação do orientador** (conversa com o autor, 01/12/2026): a apresentação mostra o que foi feito no projeto, organizada em **introdução, objetivo, metodologia e resultados**. Requisitos e diagramas entram ("Tem que colocar os requisitos, diagramas, essas coisas tudo então?" — "Sim").

**Tempo:** não há duração oficial conhecida. Monte a versão principal para **20 minutos** e marque os slides que só entram numa versão de **30 minutos** (coluna "versão" no `roteiro.md`). Com a banca das 9h e a seguinte às 10h, 20 minutos deixam tempo folgado para as perguntas. Distribuição de referência:

| Parte | 20 min | 30 min |
|---|---|---|
| Introdução | 3 | 4 |
| Objetivo | 1 | 1,5 |
| Metodologia (requisitos e diagramas) | 7 | 10 |
| Resultados (protótipo, demonstração, métricas, proposta) | 7 | 11 |
| Fechamento | 2 | 3,5 |

**Estrutura sugerida**, agrupada nas quatro partes pedidas. Os itens marcados com (30) entram só na versão de 30 minutos; na de 20, o conteúdo deles é fundido ao slide anterior ou vai para os slides reserva:

*Abertura*
1. Capa

*Introdução*
2. Tema e problema de pesquisa, com a hipótese
3. O jogo: premissa e os cinco atos (Quadro 1)

*Objetivo*
4. Objetivo geral e objetivos específicos

*Metodologia* (o que foi feito)
5. Cascata e ferramentas
6. Levantamento de requisitos: elicitação e números (31 RF, 6 RNF, 8 RN, 17 UC)
7. Casos de uso (Figura 2)
8. Diagrama de classes (Figura 3)
9. Comportamento: atividades, estados e sequência (Figuras 4 a 8, com uma em destaque na versão de 20 minutos e duas ou três na de 30)
10. DER (Figura 9)
11. Protótipo: por que Three.js (decisão de prazo) e arquitetura

*Resultados*
12. Protótipo: o quarto, o celular e o escuro (capturas)
13. Protótipo: a memória do parque (capturas) (30)
14. Demonstração (ao vivo ou vídeo)
15. Atendimento dos requisitos (14 / 7 / 10)
16. Portabilidade: resultados dos testes (30; na versão de 20, uma linha no slide 15)
17. Métricas: Pontos de Caso de Uso (2.851 h)
18. Proposta comercial

*Fechamento*
19. Considerações finais e trabalhos futuros (curto; o orientador não citou esta parte, então pode ser fundida ao slide 20 se faltar tempo)
20. Agradecimento e perguntas

Slides reserva, depois do 20, para perguntas prováveis:
- troca da Unreal pelo Three.js;
- uso de IA generativa nos sprites e cenários;
- baixo aproveitamento do questionário;
- por que Pontos de Caso de Uso e não Pontos de Função;
- RNF001 de desempenho ainda não verificado.

## 7. Pendências para a Etapa 0 (perguntar ao autor)

1. ~~Tempo~~ Sem duração oficial conhecida. Decisão: versão principal de 20 minutos, com slides extras para chegar a 30 (seção 6). Se o orientador informar um tempo, ajustar.
2. ~~A Fatec tem modelo de slides?~~ Respondido: sim, `tg-modelo-slides-v20220607.ppt` (seção 6).
3. ~~Data e equipamento~~ Respondido: 5/12/2026, às 9h (na capa: "05 DE DEZEMBRO DE 2026"). A apresentação roda no notebook do Matheus ou do Miguel, com internet. Checklist do dia:
   - .pptx, PDF e vídeo da demonstração copiados no notebook **e** num pendrive (não depender da internet para os slides);
   - adaptador HDMI e carregador;
   - testar o notebook no projetor da sala antes das 9h, com o modo de apresentação e as notas;
   - notificações desligadas e abas pessoais fechadas;
   - o protótipo baixa o Three.js da internet: se a rede falhar, usar o vídeo.
4. Demonstração: ainda sem decisão do autor. Recomendação adotada: **vídeo curto como demonstração principal** (1 a 2 minutos, gravado na Etapa 5 a partir do roteiro do jogo: celular, quarto no escuro, luz, gaveta, parque), porque controla o tempo e não depende da rede nem do desempenho do notebook (a meta de 60 quadros por segundo do RNF001 não foi medida). O jogo fica aberto numa aba para mostrar ao vivo se a banca pedir.
5. Divisão da fala: ainda sem decisão. Proposta para o roteiro, a ser confirmada pelos dois: um autor apresenta Introdução, Objetivo e Metodologia (requisitos e diagramas); o outro apresenta o protótipo, os Resultados e o Fechamento. Cada um fala cerca de 10 minutos na versão de 20.
6. ~~Há orientação do professor sobre o conteúdo?~~ Respondido: introdução, objetivo, metodologia e resultados, com requisitos e diagramas (seção 6). Limite de slides desconhecido; a versão de 20 minutos fica em torno de 17 slides.
7. ~~Subtítulo~~ Respondido: o trabalho não tem subtítulo. A capa leva só o título (seção 6).

Ainda vale perguntar ao orientador quanto tempo há para apresentar. Se ele responder antes da Etapa 1, use o tempo dele no lugar dos 20 minutos.

## 8. Regras de trabalho

1. Rode `git pull` e `git status` antes de tudo. Se houver alteração do autor sem commit, pergunte antes de mexer.
2. Não edite o `tg-ani.md` nem o .docx do TG nesta tarefa.
3. Uma etapa por vez, com parada para aprovação. Não gere o .pptx inteiro de uma vez.
4. Depois de gerar ou alterar slides, renderize em imagem e confira antes de mostrar ao autor.
5. Commit por etapa, com push normal, nunca forçado. Não commite `entrega/`, `*.pptx` nem os detectores de IA.
