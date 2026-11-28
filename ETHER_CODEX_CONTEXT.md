# Éther Training Arena --- Contexto e plano para o Codex

## Origem e objetivo

O jogador foi classificado para o Nacional de Éther TCG e não consegue sair com frequência para treinar. Quer uma interface simples para jogar em casa contra uma IA especialista, respeitando as regras oficiais e sem pagar por chamadas de API a cada rodada.

## Escolhas confirmadas pelo usuário

-   Modo: jogador contra IA.
-   Documentação: já existe material de regras e cartas.
-   Adversário: IA executada localmente.
-   Ferramenta de desenvolvimento escolhida para experimentar: Codex.

## Arquitetura proposta (a validar)

-   Frontend: React, Vite e TypeScript; Tailwind opcional.
-   Backend local: Node.js, TypeScript e Fastify.
-   Motor de regras: biblioteca TypeScript pura, independente de UI e LLM.
-   Catálogo de cartas: dados estruturados, com efeitos executáveis registrados no motor.
-   IA: heurísticas e avaliação de ações em TypeScript, complementadas por modelo local via Ollama.
-   Persistência: SQLite para decks, partidas e configurações, se necessário.
-   Testes: Vitest, testes de regras, cartas e cenários.
-   Hardware informado: RTX 3070 e 32 GB de RAM; experimentar modelo 7B/8B Q4, sem escolha definitiva.

## Princípios obrigatórios

1.  O motor é a autoridade sobre o estado e as regras. A LLM nunca altera o estado diretamente.
2.  O motor calcula ações legais; a IA escolhe um identificador; o motor revalida e executa.
3.  A IA recebe somente informações que seu jogador poderia conhecer. Nunca expor mão adversária, ordem do deck ou outras informações ocultas.
4.  Respostas inválidas, timeout ou indisponibilidade do Ollama devem acionar uma jogada legal de fallback.
5.  Não usar API paga durante partidas. Inferência local ainda consome tokens computacionais, energia e tempo.
6.  Regras e efeitos não documentados devem ser marcados como pendentes, nunca inventados.
7.  Toda regra implementada deve ter testes rastreáveis à documentação oficial, incluindo exceções.
8.  Separar estado completo, observação de cada jogador, ações e eventos. Usar aleatoriedade reproduzível para testes e replay.

## Estrutura sugerida

``` text
apps/web/
apps/server/
packages/game-engine/
packages/card-database/
packages/ai-strategy/
packages/shared-types/
knowledge/rules/
knowledge/cards/
knowledge/interactions/
knowledge/strategies/
specs/
tests/scenarios/
```

## Fluxo de uma decisão

1.  O motor produz a observação do jogador ativo e as ações legais.
2.  O controlador estratégico classifica opções.
3.  Quando útil, o Ollama recebe a observação, as opções e os textos relevantes das cartas.
4.  O controlador valida a resposta estruturada e aplica fallback se necessário.
5.  O motor executa a ação, resolve efeitos e registra eventos.
6.  A UI recebe o estado permitido ao jogador humano.

## Plano incremental

1.  Importar documentação existente, verificar versão oficial e produzir `ETHER_GAME_SPEC.md`, com dúvidas e referências.
2.  Definir estado, ações, zonas, turnos, resolução de efeitos e condições de vitória conforme a especificação.
3.  Implementar uma fatia vertical: dois decks fixos, subconjunto de cartas e uma partida completa no terminal, com testes.
4.  Criar mesa React simples, priorizando cliques e ações legais antes de drag-and-drop.
5.  Implementar adversário heurístico como baseline e integrar Ollama por adaptador substituível.
6.  Expandir cartas e interações; implementar replay e cenários de treino.
7.  Avaliar força da IA contra baseline, latência, taxa de fallback e ausência de acesso a informações ocultas.

## Documentos planejados

-   `AGENTS.md`: instruções permanentes para agentes de desenvolvimento.
-   `ETHER_GAME_SPEC.md`: especificação fiel às regras verificadas.
-   `specs/00-project-overview.md`
-   `specs/01-game-rules.md`
-   `specs/02-card-system.md`
-   `specs/03-game-engine.md`
-   `specs/04-ai-behavior.md`
-   `specs/05-ui-requirements.md`
-   `specs/06-test-scenarios.md`
-   `specs/07-implementation-plan.md`

## Pendências e limites

A documentação existente não foi anexada nem inspecionada nesta conversa. Não há regras específicas de Éther validadas, código implementado, modelo escolhido ou benchmark de desempenho. A arquitetura acima é proposta, não uma decisão integralmente aprovada. Exemplos anteriores de fases, recursos e ações eram ilustrativos e não comprovam mecânicas oficiais. Não iniciar fine-tuning ou RAG complexo antes de demonstrar necessidade. A qualidade competitiva do adversário precisa ser medida; conhecer regras não garante jogar bem.

## Primeira solicitação ao Codex

Leia este arquivo e inspecione o repositório. Localize a documentação existente de Éther e o catálogo de cartas. Se não estiverem disponíveis, solicite os arquivos ao usuário. Produza uma proposta de `AGENTS.md`, um inventário das fontes e a primeira versão de `ETHER_GAME_SPEC.md`, distinguindo fatos documentados, dúvidas e decisões técnicas propostas. Não invente regras nem implemente o motor antes de revisar a especificação com o usuário.
