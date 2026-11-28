---
run: run-agent-ether-013
work_item: mulligan-web
intent: mesa-web-ether
mode: confirm
checkpoint: plan
---

# Plano do mulligan web

- Exibir a mão que a sessão devolve, incluindo cópias repetidas, e a quantidade de mulligans restantes.
- Conectar **Mulligan** e **Manter mão** ao endpoint de ações com a revisão atual. Atualizar a tela com a resposta da API, respeitar as ações disponíveis e sinalizar falhas ou revisões obsoletas.
- Usar botões acessíveis por clique e teclado. Após manter a mão, exibir a fase retornada pelo motor. Os controles de preparação pertencem a `turno-zero-web`.
- Testar a sequência 6 → 5 → 4 → 3, o limite, a confirmação da mão, as interações por clique e teclado e os erros de requisição. Rodar testes e build do frontend e os testes do back-end.
