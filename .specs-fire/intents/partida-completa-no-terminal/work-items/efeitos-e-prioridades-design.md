---
work_item: efeitos-e-prioridades
intent: partida-completa-no-terminal
created: "2026-11-27"
mode: validate
checkpoint_1: approved
---

# Design de efeitos e prioridades

## Resumo

Compor efeitos por mecânica em um formato interno tipado. O texto auditado da carta fundamenta a definição. O estado, as janelas e a prioridade ficam sob autoridade do motor.

## Escopo

- Criar o resolvedor reutilizável e migrar Recuperação Óssea, Viajante do Éther e Abraço da Noite. Preservar a cobertura já existente dos outros efeitos durante a migração incremental.
- Avaliar `effect_data` como entrada de um adaptador posterior. O catálogo tem 115 registros com esse campo preenchido e 67 com `evolution_data`. Recuperação Óssea e Abraço da Noite têm dados estruturados. Viajante do Éther exige definição revisada a partir do texto.
- Preservar o limite compartilhado de colocação por jogador. Terreno, Pilha, Selo, Armadilha e Efeito de Ativação consomem a mesma jogada, inclusive quando o destino permitido for o campo adversário. Instantâneas da mão têm a jogada própria prevista no manual.

## Decisões

| Decisão | Escolha | Motivo |
| --- | --- | --- |
| Colocação e ativação | Validar as duas ações pelo contexto de fase e pelo estado do motor. | Colocar uma carta consome a jogada da categoria. A legalidade de ativar um efeito depende da janela e da carta. |
| Prioridade de resolução | Terrenos → Instantâneas → Armadilhas → contínuos de criaturas e Selos contínuos → ativados, Especiais, Efeitos de Ativação, Sinergias e demais Selos. | Reproduz as categorias do §8 do manual quando efeitos concorrem no mesmo momento. |
| Efeitos de mesma prioridade | Registrar casos cujo desempate precisa de confirmação. | O manual local não fixa o desempate. |
| Definições | Associar o ID à definição, com ações e conectivos reutilizáveis. | Uma carta nova coberta pelo formato exige apenas dados auditados. |
| Validação | Verificar estrutura de definições e seleções. Em `E`, validar o conjunto antes de aplicá-lo. Em `DEPOIS`, avaliar cada etapa na ordem sobre o estado resultante. | Preserva a semântica do §9 e evita mutações parciais quando a seleção é inválida. |

## Abordagem técnica

```text
Fase do motor → validação da ação e dos alvos → efeitos elegíveis
             → resolução por prioridade → atualização do estado e da visão
```

Cada ocorrência precisa identificar sua fonte, o controlador, a janela e as escolhas exigidas pelo texto da carta. Efeitos de entrada durante o Turno 0 devem ser tratados no momento documentado. Dados de cartas ocultas ficam no motor até a revelação permitida.

## Dependência

- [Ciclo de turnos](ciclo-de-turnos.md) fornece o estado das fases e janelas necessárias.

## Arquivos previstos

| Local | Finalidade |
| --- | --- |
| `backend/src/engine/` | Validar ativações, alvos e aplicar prioridades no motor. |
| `backend/tests/` | Cobrir janelas, ordem de resolução e efeitos auditados. |

## Implementação e verificação

1. Definir o formato interno, as ações iniciais e as regras para selecionar alvos.
2. Migrar os três efeitos e preservar sua integração com as janelas, a prioridade e a visão por jogador.
3. Usar testes de mecânica e as regressões dos dois decks para validar o formato. Catalogar as lacunas para organizar o restante em lotes por mecânica.
4. Vincular os cenários à [matriz](../../../../doc/matriz-regras.md) e à [auditoria dos decks](../../../../doc/auditoria-decks-iniciais.md).
