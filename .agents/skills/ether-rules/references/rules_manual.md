# Éther TCG - Manual Completo de Regras e Referência

Este documento reúne todas as regras oficiais, terminologias, mecânicas, fases e fluxo de jogo do TCG brasileiro **Éther** (Coleção *Eras Místicas*), criado por Wellington F.

---

## 1. Visão Geral e Objetivo do Jogo

- **Objetivo**: Reduzir os pontos de vida (PV) do oponente a 0 ou vencer quando o oponente não tiver mais cartas para comprar no baralho.
- **Pontos de Vida**:
  - Cada jogador inicia com **20 pontos de vida**.
  - O limite máximo de vida que pode ser atingido durante a partida é **40 pontos de vida**.
- **Composição do Baralho (Deck)**:
  - Tamanho: Entre **36 e 60 cartas**.
  - Limite de Cópias: Até **3 cópias** de cada carta (com o mesmo nome).
  - Exceção: Cartas do tipo **Pilha** podem ser incluídas em **quantidade ilimitada**.
  - Sem restrição de classes: Qualquer jogador pode montar seu deck com quaisquer combinações de cartas e classes.

---

## 2. Tipos de Cartas

O jogo conta com **5 tipos fundamentais de cartas**:

### 2.1 Criatura
- Possui valor de **Força/Vida** (número no círculo inferior direito). No combate ou efeitos:
  - **Força**: dano que ela causa ao atacar.
  - **Vida**: total de dano que ela pode receber antes de ser derrotada.
- **Fase / Nível**: NV1, NV2, NV3, NVE (Nível Especial).
- **Sequência / Condição de Evolução**: Requisitos necessários para que a carta suba de nível (evolução por turnos, pilhas ou descarte/derrota).
- **Habilidade / Efeitos**: Habilidades de entrada, contínuas ou de ativação descritas no corpo da carta.
- **Sinergia**: Efeito constante de suporte para outras cartas de mesma família/tipo. A sinergia permanece ativa mesmo após a criatura sair de campo. **Importante**: a sinergia não afeta a própria criatura que a possui.

### 2.2 Carta de Pilha
- Exemplos: Livro, Maré, Sangue, Ossos, Moeda, Tridente, etc.
- Podem ser colocadas no **seu campo** ou no **campo do oponente SEM RESTRIÇÕES**.
- Não precisam de preparação para entrar em campo (exceto quando especificado de outra forma).
- Funcionam como fonte de evolução para criaturas e ativadores de efeitos/especiais.
- Se ambos jogam com a mesma pilha (ex: Maré), cada um mantém suas cartas em slots separados, mas certas condições contam o total conjunto no campo ("no campo" vs "no seu campo").

### 2.3 Carta de Terreno
- Podem ser colocados no seu campo ou no campo do oponente **SEM RESTRIÇÕES**.
- Limite: **Apenas 1 terreno ativo no seu campo**. Pode ser substituído quando desejar (o terreno anterior vai para o descarte).
- Concede efeitos constantes/estáticos. Se o terreno sai de campo, o bônus/buff concedido é removido imediatamente das criaturas afetadas.

### 2.4 Carta de Efeito de Ativação
- Entram sempre em campo **viradas para baixo** (em preparação).
- **Quando podem ser ativadas**:
  - Durante o seu turno;
  - Durante sua fase de defesa;
  - Durante a fase de transição (quando o jogador passa a vez para o outro, antes do início do turno).
- **Não podem ser ativadas**:
  - Durante o turno do adversário (fora da defesa ou transição própria);
  - Durante o turno de defesa do adversário;
  - Durante a fase de transição do adversário.

### 2.5 Carta de Armadilha
- Entram sempre em campo **viradas para baixo** (em preparação).
- Diferencial chave: Podem ser ativadas **durante o turno do adversário** (após a compra da primeira carta do turno dele), além do próprio turno, da fase de defesa e da fase de transição.
- Não podem ser ativadas durante a defesa ou transição do adversário.

### 2.6 Cartas de Selo
- Entram nos slots de pilhas / efeitos de ativação.
- Funcionam como efeitos especiais ativados a prazo (cumprindo condições dentro de um número limite de turnos).
- O selo precisa "ver" as condições sendo cumpridas a partir do momento em que entra em campo.
- Se cumprir o requisito no tempo estipulado, torna-se um efeito permanente. Se o limite de turnos expirar sem cumprir a condição, é descartado. Se for quebrado ou descartado, o buff é perdido.

---

## 3. Estrutura do Playmat (Tabuleiro) e Regras de Posicionamento

- **Slots de Criaturas**: 4 slots (dispostos da esquerda para a direita).
  - É **obrigatório seguir a sequência da esquerda para a direita** (não é permitido colocar uma carta no slot 4 pulando slots vazios anteriores).
  - Criaturas NV1 entram viradas para cima (ativas).
  - Criaturas NV2, NV3 ou NVE podem ser colocadas viradas para baixo em preparação.
- **Slots de Efeitos / Pilhas**: 4 slots dedicados abaixo dos slots de criaturas.
- **Slot de Terreno**: 1 slot dedicado à esquerda.
- **Slot de Descarte**: Cemitério de cartas derrotadas ou descartadas.
- **Slot de Baralho**: Onde o deck fica virado para baixo.
- **Slot de Éther**: Zona especial fora de jogo para onde certas cartas são enviadas por efeitos de exílio/envio.
- **Uso de Marcadores / Dados**: É **obrigatório** utilizar dados/marcadores para:
  1. Valor de vida/ataque atual (buffs/debuffs e dano recebido).
  2. Número de turnos que a carta está em campo (marcador no canto superior esquerdo).

---

## 4. Início da Partida e Preparação

1. **Decisão de Iniciativa**: Realizada por rolagem de dados (ex: D6). O vencedor decide a ordem e inicia o Turno 1 após a conclusão do Turno 0.
2. **Mão Inicial**: Cada jogador compra **6 cartas**.
3. **Regra de Mulligan**:
   - 1º Mulligan: Devolve as 6 cartas, embaralha e compra 5.
   - 2º Mulligan: Devolve as 5, embaralha e compra 4.
   - 3º Mulligan (Limite): Devolve as 4, embaralha e compra 3.
   - O baralho deve ser sempre reembaralhado na frente do oponente.

---

## 5. Turno 0 (Turno de Preparação)

Nenhum jogador compra cartas nem ataca no Turno 0. Os jogadores se alternam para realizar:
1. Colocar **1 carta NV1 ativa** (virada para cima) no slot 1.
2. Preparar **1 carta NV2, NV3 ou NVE** (virada para baixo em preparação).
3. Colocar **1 Terreno** OU **1 Pilha** (ativa) OU **1 Efeito de Ativação / Armadilha / Selo** (virada para baixo).
4. Usar até **3 cartas de efeito instantâneo direto da mão** (com o mesmo nome em uma só jogada).
5. Efeitos de entrada de terrenos, criaturas e sinergias aplicam-se imediatamente.
*(Nota: O Turno 0 não conta turnos para evolução de criaturas; a contagem de turnos em campo se inicia no Turno 1).*

---

## 6. Estrutura do Turno Padrão (Ciclo do Éther)

A contagem de turnos é compartilhada (um turno completo só se conclui quando ambos os jogadores realizaram suas fases):

1. **Fase de Compra**: O jogador do turno compra 1 carta do baralho.
2. **Fase de Preparação e Ações**:
   - Baixar 1 criatura NV1 OU ativar/evoluir uma criatura que estava em preparação.
   - Baixar 1 carta em preparação (virada para baixo).
   - Baixar 1 terreno, pilha, efeito de ativação, armadilha ou selo.
   - Jogar até 3 efeitos instantâneos (com o mesmo nome) da mão.
3. **Fase de Ativação / Sinergia**: Resolução de efeitos de entrada, habilidades contínuas e acúmulos de sinergia.
4. **Fase de Evolução**: Cumprir condições para evoluir criaturas ativas ou promover cartas preparadas.
5. **Fase de Combate (Ataque e Defesa)**:
   - O jogador atacante declara quais criaturas ativas atacam.
   - Criaturas que entraram ativas neste turno podem atacar imediatamente.
   - O defensor escolhe quais de suas criaturas ativas bloqueiam quais atacantes.
   - Resolução de combate: Ambas as criaturas trocam dano simultaneamente baseado em seus pontos de Força.
   - Ataques não bloqueados causam dano direto aos pontos de vida do jogador defensor.
   - Sobrevivência: Se uma criatura não tiver seu HP zerado, permanece com a vida reduzida (não há cura natural no final do turno). Se chegar a 0, é derrotada e vai para o descarte.
6. **Fase de Encerramento (Fim do Turno)**:
   - Atualização de marcadores, contagem de turnos em campo e encerramento de efeitos temporários.

---

## 7. Mecânicas de Evolução

Para uma criatura subir de nível (NV1 -> NV2 -> NV3 -> NVE), ela precisa satisfazer os requisitos descritos na carta.

### Regra Geral de Preparação
- A carta a ser evoluída precisa passar **pelo menos 1 turno virada para baixo em preparação** antes de ser ativada na evolução.

### Modos de Evolução:
1. **Por Turnos**:
   - Exige que a criatura permaneça um número determinado de turnos em campo.
   - Contagem pode ser marcada no início ou fim do turno, desde que os turnos completos sejam cumpridos.
2. **Por Pilhas**:
   - Requer certa quantidade de pilhas no campo (ou pilhas específicas).
   - Diferente da evolução por turnos, a maioria não exige que as pilhas tenham entrado depois da criatura (a menos que diga explicitamente "veja o descarte de pilhas").
3. **Por Descarte / Derrota ("Veja")**:
   - A criatura precisa "ver" o descarte ou a derrota acontecer enquanto estiver ativa em campo. Eventos ocorridos antes de sua entrada não contam.

### Regras de Jogada Adicional na Evolução:
- Regra básica: Limite de 1 NV1 por turno.
- **Situação 1**: Ao evoluir uma NV1 para NV2 (ou superior), o jogador ganha o direito de baixar **mais 1 criatura NV1** da mão no mesmo turno.
- **Situação 2**: Se o jogador baixou uma NV1 e tem uma evolução em preparação cujos requisitos já são satisfeitos por outra criatura, pode evoluí-la no mesmo turno.
- **Situação 3**: Se a carta de evolução está em preparação e a NV1 baixada da mão já cumpre imediatamente os requisitos (ex: por criar uma pilha ao entrar), ela pode ser evoluída imediatamente (a NV1 não precisou ficar em preparação).

---

## 8. Prioridade de Resolução de Efeitos

Quando múltiplos efeitos ocorrem, a ordem de prioridade oficial é:
1. **Terrenos** (Efeitos contínuos/estáticos de terrenos têm prioridade máxima).
2. **Instantâneas**.
3. **Armadilhas**.
4. **Efeitos contínuos de criaturas** (*"Uma vez por turno..."*, *"Sempre que..."*, *"Todo início de turno..."*, e Selos de efeito contínuo).
5. **Efeitos ativados, Especiais, Efeitos de Ativação, Sinergias** (e Selos não contínuos).

---

## 9. Glossário Oficial de Termos e Regras Específicas

- **Ao atacar ou ao Defender**: Escolha entre uma das duas situações; o efeito não funciona em ambas ao mesmo tempo.
- **Ativo(a)**: Carta virada para cima no campo.
- **Coloque vs Crie**:
  - *Coloque*: Ação de mover uma carta real da mão para o campo. Efeitos que exigem "colocar" só ativam dessa forma.
  - *Crie*: Ação de gerar um token/marcador de pilha (ex: Sangue, Moeda, Tridente).
- **Controle**: Permite utilizar a criatura para atacar o adversário ou bloquear criaturas dele.
- **Derrota (0)**: Ocorre quando os pontos de vida (PV) de uma criatura chegam a 0 (por combate ou dano direto de efeito).
  - *Regra da Derrota com Evoluções*: Quando uma criatura com cartas de evolução anteriores embaixo é derrotada, **todas as cartas da pilha vão para o descarte** e todas contam como descartes/derrotas.
- **Descarte**:
  - Mover uma carta para o cemitério (da mão, do campo ou ao usar feitiços/efeitos).
  - *Descarte Específico*: A carta detalha de onde descartar (ex: "da sua mão").
  - *Descarte Não Específico*: Não especifica o local, podendo ser escolhido da mão ou do campo.
  - *Regra do Descarte com Evoluções*: Se uma criatura evoluída for descartada diretamente por um efeito de descarte (sem ter seus PV zerados), **apenas a carta de nível mais alto é descartada**. A carta anterior que estava por baixo permanece em campo e torna-se a criatura ativa com todos os seus efeitos e sinergias restaurados.
- **Envio (para o Éther)**: Mover a carta permanentemente para a zona do Éther (exílio/fora de jogo), seja vinda da mão, descarte ou campo.
- **Efeito vs Especial**: Habilidades de criaturas. A distinção existe para cartas que interagem ou previnem tipos específicos (ex: imunidade a dano por Especial não impede dano por Efeito).
- **Início do Turno**: Ocorre imediatamente após a compra da carta do turno.
- **Fim do Turno**: Ocorre ao declarar ataque ou passar a vez.
- **Marca do Vazio**: Marcadores específicos usados por Criaturas do Vazio.
- **Pesadelo**: Marcadores de campo gerenciados individualmente por jogador.
- **Presságio**: Efeitos ativados ao revelar informações ocultas da mão ou do topo do deck ("veja" ou "revele").
- **Renascer / Substituir**: Condição de evolução em que a carta atual é descartada e a nova toma seu lugar.
- **Sequência / Despertar / Ascender**: Condição de evolução em que a carta nova é colocada em cima da carta anterior (mantendo-a embaixo).
- **Termo "DEPOIS"**: Indica ações independentes. Se a primeira parte não puder ser cumprida, a segunda parte ainda se resolve completamente.
- **Termo "E"**: Indica ações estritamente dependentes/interligadas. Ambas as ações precisam acontecer juntas; se uma falhar, a outra não ocorre.
- **Termo "PARA"**: Estabelece uma relação de condição e causa. A primeira parte é o custo/condição obrigatório para que a segunda se realize.
- **Veja**: Indica que o efeito só contabiliza eventos ocorridos após a entrada da criatura ativa em campo.
- **Vida Base**: O valor nominal de HP impresso na carta, desconsiderando quaisquer buffs, debuffs ou danos.
- **Pontos de Vida (Jogador) vs PV (Criatura)**:
  - *Ganhe 1 de vida* = Afeta os pontos de vida do jogador.
  - *Receba +1* / *Ganhe +1* (com sinais matemáticos) = Afeta a Força/Vida da criatura.
- **No Campo vs No Seu Campo**:
  - *"No Campo"*: Conta elementos nos dois lados do tabuleiro (jogador e oponente).
  - *"No Seu Campo"*: Restringe-se exclusivamente ao seu lado do tabuleiro.
