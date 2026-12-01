# Prompts e instruções do projeto: apresentação do TG Ani

## 1. Novas instruções do projeto (colar em Projeto → Instruções, no Claude Desktop)

As instruções atuais, do "documentador técnico" com as Fases 1 e 2 da Cascata, são do começo do projeto e já não valem: os requisitos e o design estão prontos e o TG foi aprovado. Substitua por este texto:

```
Projeto: Trabalho de Graduação de ADS (Fatec Franca "Dr. Thomaz Novelino") sobre o jogo
narrativo contemplativo Ani אֲנִי. Autores: Matheus Faria de Souza Junior e Miguel Kelton
Rocha. Orientador: Prof. Me. Leonardo Henrique Raiz.

Fonte de verdade: o repositório GitHub omatheusfaria/Ani (pasta local C:\Users\lampe\Ani).
O texto do TG está no tg-ani.md e já foi aprovado pelo orientador: não altere o texto sem
pedido explícito. Os documentos anexados a este projeto podem estar desatualizados; em caso
de diferença, vale o repositório.

Antes de qualquer tarefa:
1. Leia o handoff mais recente na raiz do repositório (handoff-tg-ani-*.md); a tarefa atual
   está nele.
2. Carregue a skill tg-ani-documentacao (canon, grafias, decisões do projeto) e as skills
   que o handoff indicar.
3. Rode git pull e git status; se houver alteração sem commit, pergunte antes de mexer.

Como trabalhar:
- Uma etapa por vez, com parada para eu aprovar. Mostre o antes e o depois de mudanças
  de texto.
- Nunca invente números, versões, citações ou fatos: confira no tg-ani.md ou pergunte.
- Escreva de forma direta e impessoal, sem negrito ou aspas de ênfase, sem frases de efeito.
- Um commit por assunto, push normal. Não commite entrega/, *.docx, *.pptx nem os
  detectores de IA.
- Responda em português do Brasil.
```

## 2. Prompt de abertura da nova sessão

```
Leia o handoff-tg-ani-apresentacao.md na raiz do repositório e carregue as skills
tg-ani-documentacao, apresentacao-banca-tg-ani e pptx. A tarefa é montar a apresentação
do TG para a banca em PowerPoint, seguindo o plano em etapas da seção 5.

Antes de editar qualquer coisa:
1. Rode git pull e git status e me diga se há alterações sem commit.
2. Faça a Etapa 0: me pergunte as pendências da seção 7, todas de uma vez.

Não passe para a Etapa 1 antes de eu responder.
```

## 3. Prompts por etapa (usar um de cada vez, depois de aprovar a etapa anterior)

**Etapa 1: roteiro**
```
Etapa 1. Monte o docs/apresentacao/roteiro.md a partir da estrutura sugerida no handoff
(seção 6), ajustada ao tempo que eu informei. Para cada slide: título, mensagem principal
em uma frase, origem no TG (seção, quadro ou figura), tempo previsto e quem fala. Some o
tempo total no fim. Não escreva o conteúdo dos slides ainda.
```

**Etapa 2: conteúdo (repetir para cada bloco)**
```
Etapa 2, bloco [1: slides 1 a 7 | 2: slides 8 a 13 | 3: slides 14 ao fim]. Escreva no
docs/apresentacao/conteudo.md o texto desses slides: título, no máximo 5 itens curtos e as
notas do apresentador. Confira cada número no tg-ani.md e cite a linha. Pare no fim do bloco.
```

**Etapa 3: visual**
```
Etapa 3. Proponha o visual da apresentação: modelo, fontes e cores (de preferência ligadas
à paleta do Ato I e do parque, sem perder contraste em projetor). Gere o
entrega/apresentacao/TG-Ani-banca.pptx só com 3 slides de amostra (capa, slide de texto e
slide de diagrama), renderize em imagem e me mostre.
```

**Etapa 4: montagem (repetir para cada bloco)**
```
Etapa 4, bloco [1 | 2 | 3]. Monte no .pptx os slides desse bloco a partir do conteudo.md
aprovado, no visual aprovado. Renderize, confira cada slide e me mostre as imagens. No fim
do último bloco, rode o agente revisor-slides-tg e me traga o relatório.
```

**Etapa 5: mídia**
```
Etapa 5. Revise os slides com diagramas e capturas: amplie ou recorte os que ficarem
ilegíveis, confira legenda e "Fonte: Autor" e prepare o slide da demonstração com o link do
protótipo e o vídeo de plano B (entrega/apresentacao/demo.mp4, que eu vou gravar).
```

**Etapa 6: fechamento**
```
Etapa 6. Crie os slides reserva com as perguntas prováveis da banca listadas no handoff,
com respostas curtas tiradas do tg-ani.md. Rode o revisor-slides-tg na versão final,
corrija o que eu aprovar e gere o PDF de segurança. Depois me passe um roteiro de ensaio
com o tempo de cada slide.
```

**Quando eu editar o .pptx à mão**
```
Editei o TG-Ani-banca.pptx no PowerPoint. Compare com o docs/apresentacao/conteudo.md,
me mostre as diferenças e leve para o conteudo.md as que eu aprovar.
```
