# Handoff: apresentação do TG "Ani אֲנִי" para a banca

Data: 01/12/2026. Autores: Matheus Faria de Souza Junior (GitHub `omatheusfaria`) e Miguel Kelton Rocha. Orientador: Prof. Me. Leonardo Henrique Raiz.

> **Antes de começar:** leia este arquivo inteiro e carregue as skills listadas na seção 3. Trabalhe **uma etapa por vez** (seção 5) e pare no fim de cada uma para o autor aprovar.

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

## 3. Ferramentas

**Onde trabalhar:** numa sessão do **Claude Desktop** com a pasta `C:\Users\lampe\Ani` conectada. É lá que a skill `pptx` está disponível. Se a sessão for no Claude Code (VS Code), abra o OmniRoute antes. Confira também se a skill `pptx` aparece na lista; se não aparecer, gere o .pptx pelo Claude Desktop. Os ajustes finos podem ser feitos dentro do PowerPoint, com o Claude for PowerPoint.

| Ferramenta | Para quê |
|---|---|
| Skill `tg-ani-documentacao` | Canon do projeto: grafias, atos, protagonista, Unreal × protótipo em Three.js. Carregar antes de escrever qualquer slide. |
| Skill `apresentacao-banca-tg-ani` | Regras da apresentação: estrutura, limite de texto por slide, de onde tirar cada número e conferências. Ela é criada nesta sessão; se não estiver salva, siga a seção 6 deste handoff. |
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
| Vídeo da demonstração (plano B) | `entrega/apresentacao/demo.mp4` | Gravado pelo autor |

**Regra principal:** o texto dos slides nasce no `conteudo.md`, que o autor aprova. Edições feitas direto no .pptx devem voltar para o `conteudo.md`, como já se faz com o .docx.

## 5. Plano em etapas

Cada etapa termina com uma entrega e uma parada para aprovação. Faça um commit por etapa (só dos `.md`).

| Etapa | O que fazer | Entrega | Parada |
|---|---|---|---|
| 0. Decisões | Confirmar com o autor os pontos da seção 7 | Respostas registradas no topo do `roteiro.md` | Autor responde |
| 1. Roteiro | Lista de slides: título, mensagem principal em uma frase, seção/quadro/figura do TG de origem, tempo previsto e quem fala (Matheus ou Miguel) | `roteiro.md` | Autor aprova a ordem e o tempo |
| 2. Conteúdo | Texto de cada slide (título e até 3 a 5 itens curtos) e notas do apresentador, em blocos: slides 1–7, 8–13, 14–fim | `conteudo.md`, um bloco por vez | Autor aprova cada bloco |
| 3. Visual | Definir o modelo (da Fatec, se houver, ou próprio), as fontes e as cores. Montar 3 slides de amostra: capa, slide de texto e slide de diagrama | `TG-Ani-banca.pptx` com 3 slides e as imagens renderizadas | Autor aprova o visual |
| 4. Montagem | Gerar o .pptx completo **por bloco**, renderizar e conferir cada bloco antes do próximo. Rodar o `revisor-slides-tg` | .pptx completo e relatório do revisor | Autor revisa |
| 5. Mídia | Recortar ou ampliar os diagramas que ficarem ilegíveis; inserir as capturas; preparar o slide da demonstração (link do jogo e vídeo de plano B) | .pptx atualizado e `demo.mp4` | Autor confere legibilidade |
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
- **Capa:**
  - Fatec Franca "Dr. Thomaz Novelino";
  - Tecnologia em Análise e Desenvolvimento de Sistemas;
  - título;
  - autores: Matheus Faria de Souza Junior e Miguel Kelton Rocha;
  - orientador: Prof. Me. Leonardo Henrique Raiz;
  - Franca/SP, 2026.

**Estrutura sugerida** (ajustar ao tempo da banca na Etapa 1):

1. Capa
2. Problema de pesquisa e hipótese
3. Objetivos
4. O jogo: premissa e os cinco atos (Quadro 1)
5. Metodologia: Cascata e ferramentas
6. Levantamento de requisitos: elicitação e números (RF, RNF, RN, UC)
7. Casos de uso (Figura 2)
8. Diagrama de classes (Figura 3)
9. Comportamento: atividades, estados e sequência (Figuras 4 a 8, com uma ou duas em destaque)
10. DER (Figura 9)
11. Por que o protótipo em Three.js (decisão de prazo) e sua arquitetura
12. Protótipo: o quarto, o celular e o escuro (capturas)
13. Protótipo: a memória do parque (capturas)
14. Demonstração (ao vivo ou vídeo)
15. Atendimento dos requisitos (14 / 7 / 10)
16. Portabilidade: resultados dos testes
17. Métricas: Pontos de Caso de Uso (2.851 h)
18. Proposta comercial
19. Considerações finais e trabalhos futuros
20. Agradecimento e perguntas

Slides reserva, depois do 20, para perguntas prováveis:
- troca da Unreal pelo Three.js;
- uso de IA generativa nos sprites e cenários;
- baixo aproveitamento do questionário;
- por que Pontos de Caso de Uso e não Pontos de Função;
- RNF001 de desempenho ainda não verificado.

## 7. Pendências para a Etapa 0 (perguntar ao autor)

1. Quanto tempo a banca dá para a apresentação, e quanto tempo de perguntas?
2. A Fatec tem modelo de slides obrigatório ou recomendado?
3. Data e local da banca. Haverá computador e internet na sala?
4. A demonstração será ao vivo, por vídeo ou pelos dois (vídeo como plano B)?
5. Como Matheus e Miguel dividem a fala?
6. Há orientação do professor sobre o conteúdo da apresentação, como seções obrigatórias ou limite de slides?

## 8. Regras de trabalho

1. Rode `git pull` e `git status` antes de tudo. Se houver alteração do autor sem commit, pergunte antes de mexer.
2. Não edite o `tg-ani.md` nem o .docx do TG nesta tarefa.
3. Uma etapa por vez, com parada para aprovação. Não gere o .pptx inteiro de uma vez.
4. Depois de gerar ou alterar slides, renderize em imagem e confira antes de mostrar ao autor.
5. Commit por etapa, com push normal, nunca forçado. Não commite `entrega/`, `*.pptx` nem os detectores de IA.
