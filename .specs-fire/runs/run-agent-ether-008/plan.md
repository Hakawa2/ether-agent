---
run: run-agent-ether-008
work_item: base-frontend
intent: mesa-web-ether
mode: confirm
checkpoint: plan
---

# Plano da base do frontend

- Criar o app React, Vite e TypeScript em `frontend/` e instalar Tailwind CSS v4 com o plugin do Vite.
- Inicializar shadcn/ui pelo CLI e instalar os componentes usados na primeira tela.
- Construir a tela inicial responsiva da Arena com uma prévia estática da mesa. Usar componentes acessíveis e apresentar os dados de demonstração como prévia.
- Adicionar scripts na raiz para desenvolvimento, build e testes da UI. Preservar os comandos do back-end.

## Verificação

Compilar o frontend, testar a tela com Vitest e React Testing Library, verificar a renderização em desktop e viewport estreito e rodar os testes do back-end.

O playmat interativo e a sessão conectada ao motor entram nos itens seguintes.
