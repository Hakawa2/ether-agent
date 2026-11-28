---
run: run-agent-ether-002
work_item: mapear-regras
intent: partida-completa-no-terminal
mode: confirm
checkpoint: plan
---

# Plano de implementação

## Abordagem

- Percorrer as seções do manual local e conferir as skills de regras, turnos, evolução e glossário.
- Criar uma matriz com identificador, referência, cenário esperado e cobertura para cada regra documentada.
- Registrar divergências e lacunas. Sinalizar a cobertura que depende da futura auditoria dos dois decks.

## Arquivos

| Arquivo | Mudança |
| --- | --- |
| `doc/matriz-regras.md` | Matriz de regras e questões pendentes |
| `ETHER_GAME_SPEC.md` | Link para a matriz |

## Verificação

Conferir a cobertura das seções do manual, a unicidade dos identificadores e as referências. Executar `npm test` para verificar a base existente.
