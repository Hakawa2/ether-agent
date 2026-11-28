---
run: run-agent-ether-009
work_item: efeitos-e-prioridades
intent: partida-completa-no-terminal
mode: validate
checkpoint: plan
---

# Plano de efeitos e prioridades

Baseado no [design aprovado](../../intents/partida-completa-no-terminal/work-items/efeitos-e-prioridades-design.md).

1. Criar o formato interno para janela, prioridade, alvos, ações e composição. Separar a detecção de alvo ausente de uma seleção inválida.
2. Implementar compra, descarte da fonte, descarte de criatura selecionada na mão, envio de NV1 ao Éther e perda de PV. Testar a validação atômica em `E` e a resolução independente em `DEPOIS`. Catalogar `PARA` para o próximo grupo de mecânicas com custo.
3. Migrar Recuperação Óssea, Viajante do Éther e Abraço da Noite, mantendo os comandos e as visões autorizadas. Remover os ramos diretos dessas três cartas do fluxo de ativação conforme a migração. Preservar os demais comportamentos já testados.
4. Testar um efeito composto de dados sem acrescentar código de carta ao fluxo, executar os testes existentes e registrar a cobertura e as lacunas. Qualquer adaptação dos dados brutos do catálogo deve ser validada contra o texto antes da execução.

| Área | Mudança |
| --- | --- |
| `backend/src/engine/` | Formato interno, ações, definições migradas e integração com o ciclo. |
| `backend/tests/` | Testes das mecânicas e regressões das cartas migradas. |
| `doc/auditoria-decks-iniciais.md` | Cobertura atualizada, dados reaproveitáveis e lacunas. |
