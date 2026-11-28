# Ciclo de turnos

Na raiz, use `npm run build` e `npm start -- --seed 42`. Use `/manter`, `/encerrar`, `/iniciar`, `/comprar` e `/passar`. Na demonstração, o NecroLock compra e passa automaticamente.

O motor controla compra, preparação e transição. O número do turno avança após as duas vezes, e o limite de colocação é restabelecido a cada compra inicial bem-sucedida. Os eventos de início e fim ficam disponíveis para o futuro resolvedor. A tentativa de compra sem carta interrompe o ciclo para o tratamento da condição de vitória.

O terminal demonstrou os dois primeiros turnos. Os 45 testes passaram.
