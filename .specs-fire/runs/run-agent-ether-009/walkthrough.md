# Piloto do resolvedor orientado a dados

O plano revisado migrou Recuperação Óssea, Viajante do Éther e Abraço da Noite para definições de compra, descarte, envio e perda de PV. Os grupos de ações representam E e as etapas representam DEPOIS. O motor prepara as ações usando as escolhas validadas e aplica as etapas elegíveis automaticamente.

Eco do Abismo preserva o fluxo de escolha adversária existente. Abra o terminal com `npm start -- --seed 3` após compilar. Use `/manter`, `/baixar 5`, `/encerrar`, `/iniciar`, `/comprar` e `/ativar 1`. Após o descarte adversário, a compra do efeito ocorre automaticamente.

Os 62 testes passaram. O restante da migração, incluindo escolhas assíncronas de outro jogador, anulação e adaptação de dados brutos do catálogo, ficou fora do piloto aprovado.
