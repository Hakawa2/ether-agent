---
run: run-agent-ether-011
work_item: sessao-web
intent: mesa-web-ether
mode: confirm
checkpoint: plan
---

# Plano da sessão web

- Criar um adaptador HTTP local com Node para abrir sessão com Novo Delírio e NecroLock, consultar a observação e enviar ações. Manter as sessões e a validação no servidor. Usar um proxy de desenvolvimento do Vite para as chamadas da UI.
- Publicar somente a projeção do jogador local e as ações disponíveis. Excluir a semente, a ordem dos baralhos, a mão adversária e a identidade de cartas adversárias ocultas. Preservar o estado quando uma ação for rejeitada.
- Ligar a mesa existente à observação retornada pelo servidor. A tela terá entrada para iniciar a sessão e indicará erros de conexão. Os controles de mulligan e preparação serão entregues nos respectivos itens da UI.
- Verificar duas sessões independentes, dados ocultos, ação aceita e ação rejeitada, e o carregamento da mesa com o servidor local. Rodar build e testes do frontend e do back-end.
