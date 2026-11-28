# Especificação Oficial do Arquétipo: Marionetes & Marionetista
**Éther TCG — Coleção Eras Místicas**  
*Documento de Regras Técnicas, Mecânicas de Conexão, Controle e Prioridade*

---

## 1. Visão Geral do Arquétipo

O arquétipo **Marionetes** introduz uma dinâmica assimétrica de titereiro e marionetes. Diferente de arquétipos convencionais de combate direto, as Marionetes dependem de fios, conexões e comandos do seu comandante supremo: o **Marionetista (Servan)**.

O arquétipo opera em torno de três pilares centrais:
1. **Pilha de Fios**: O combustível etéreo necessário para manipular marionetes e oponentes.
2. **Conexão (`Conectar`)**: Vínculo estabelecido por uma Marionete a qualquer criatura em campo para desencadear gatilhos, buffs, debuffs e compras.
3. **Controle (`Controlar`)**: Manipulação forçada de criaturas do oponente via fios de titereiro, permitindo utilizá-las para atacar no seu turno.

---

## 2. O Marionetista (Servan, NVE)

O Marionetista é o maestro e o motor central do baralho.

### 2.1 Natureza e Estatísticas
- **Tipo de Carta**: Criatura de Nível Especial (`NVE`).
- **Posicionamento**: Ocupa normalmente um dos 5 slots de criaturas no Playmat.
- **Poder e Vida**: **Não possui Poder nem Vida** (`-` / nulo).
  - **Imunidade a Buffs**: Não pode receber bônus de Poder ou Vida (+X/+Y).
  - **Inaptidão Marcial**: **Não pode declarar ataque** e **não pode ser declarado como defensor**.

### 2.2 Regras de Construção de Baralho (Deckbuilding)
- **Identidade Única**: É permitido apenas **1 Marionetista diferente** por baralho.
- **Quantidade de Cópias**: Até **3 cópias** do mesmo Marionetista no deck.
- **Tutor de Preparação (Turno 0)**: Se o seu baralho for composto **exclusivamente por cartas Marionetes**, você pode buscar o Marionetista do baralho e colocá-lo diretamente no campo durante o Turno 0 (Preparação). Caso contrário, ele só pode ser tutorado ao atingir **4 Pilhas de Fios** no seu campo.

### 2.3 Geração de Recursos (Pilha de Fios)
- **Entrada em Campo**: Assim que o Marionetista entra no campo (inclusive no Turno de Preparação 0), você cria **1 Pilha Fios**.
- **Início de Turno**: No início de cada um dos seus turnos, crie **1 Pilha Fios**.

### 2.4 Resiliência e Proteção
- **Proteção Absoluta**: Enquanto houver **pelo menos uma Marionete no seu campo**, o Marionetista **não pode ser descartado e nem enviado ao Éther**.
- **Recuperação Reativa**: Se o Marionetista for enviado ao descarte ou ao Éther (em situações onde não havia Marionetes aliadas para protegê-lo):
  - Você pode descartar uma Marionete da sua mão ou do seu campo;
  - Ao fazer isso, coloque o Marionetista de volta em campo diretamente do descarte ou do Éther;
  - **Janela de Ativação**: Pode ser executado durante o seu turno de ataque, no seu turno de defesa ou no passe de turno do adversário.

### 2.5 Habilidades e Custos do Marionetista
O Marionetista concede duas ações ativadas pelo consumo de Pilhas de Fios:

| Ação | Custo em Fios | Janela de Ativação | Efeito |
| :--- | :---: | :--- | :--- |
| **Comando de Especial** | **1 Pilha Fios** | Seu turno ou no turno do oponente | Ativa imediatamente o Especial de uma Marionete sua em campo. |
| **Controle de Criatura** | **3 Pilhas Fios** | Seu turno (1x por turno) | Assume o controle de uma criatura do oponente através de uma Marionete. |

---

## 3. Prioridade de Ativação (Janela de Resposta)

O Marionetista possui uma prerrogativa de timing única no jogo:
> **Regra de Prioridade do Marionetista:**  
> O Marionetista tem prioridade para ativar o Especial de uma Marionete **antes** da resolução de efeitos ou especiais de criaturas adversárias.

### Cenários de Aplicação Prática:
- **Cenário A (Remoção Iminente - Menino Exilado vs Marionetes de Pano):**  
  O oponente joga *Menino Exilado*, cujo efeito descarta uma criatura NV1 (alvejando suas *Marionetes de Pano*).  
  *Resolução:* Antes da resolução do descarte, você gasta 1 Pilha de Fios com o Servan, conecta as *Marionetes de Pano* e compra 1 carta. Em seguida, a remoção do adversário se resolve e as *Marionetes de Pano* vão para o descarte.
- **Cenário B (Contra-ataque Defensivo - Menino Exilado vs Boneco Costurado):**  
  O oponente tenta remover o seu *Boneco Costurado* com *Menino Exilado*.  
  *Resolução:* Você gasta 1 Pilha Fios com o Servan, conecta o *Boneco Costurado* no próprio *Menino Exilado* e aplica -2 de vida/poder a ele. Caso isso zere o *Menino Exilado*, ambos são descartados.

---

## 4. Conectar vs. Controlar (Distinção Mecânica)

É vital diferenciar a ação de **Conectar** da ação de **Controlar**:

```mermaid
flowchart TD
    A["Ação com Pilha Fios"] --> B{"Tipo de Comando"}
    B -->|"1 Fio: Conectar"| C["Marionete se vincula a um alvo"]
    C --> C1["Alvo: Criatura própria ou adversária"]
    C --> C2["Dispara gatilho do Especial da Marionete"]
    C --> C3["Não assume comando da criatura"]

    B -->|"3 Fios: Controlar"| D["Marionete assume controle de criatura adversária"]
    D --> D1["Permite atacar com a criatura do oponente no seu turno"]
    D --> D2["Não pode defender com ela"]
    D --> D3["Oponente ainda pode usar para atacar/defender no turno dele"]
```

### 4.1 A Mecânica de `Conectar`
- Uma Marionete é vinculada a uma criatura (aliada ou inimiga).
- É a condição prévia para ativar a maioria dos Especiais de Marionete.
- **Exemplos de Conexão:**
  - *Marionetes de Pano*: Conecta-se a uma criatura (inclusive ao próprio Servan) para comprar 1 carta.
  - *Boneco de Madeira*: Conecta-se a uma criatura inimiga; enquanto conectada, a criatura não pode atacar.
  - *Boneca de Porcelana*: Conecta-se a uma criatura; na próxima vez que sofrer dano, a criatura conectada é descartada.
  - *Boneco de Seda*: Conecta-se a uma criatura; gera +1 Pilha Fios todo início de turno.

### 4.2 A Mecânica de `Controlar`
- Requer o descarte de **3 Pilhas de Fios** via comando do Servan.
- Uma Marionete sua passa a ser o canal de manipulação de uma criatura específica do adversário.

#### Regras de Combate da Criatura Controlada:
1. **Ataque com a Criatura Inimiga:** No seu turno, você pode declarar ataque utilizando a criatura controlada do adversário. O oponente escolhe normalmente se quer usar outra criatura dele para defender ou sofrer o dano nos PVs.
2. **Proibição de Defesa pelo Titereiro:** Quando você for atacado no turno do oponente, você **NÃO PODE** usar a criatura controlada para defender seus pontos de vida. Apenas suas próprias criaturas (incluindo as Marionetes) podem ser declaradas defensoras.
3. **Autonomia Parcial do Oponente:** A criatura continua no campo do oponente. No turno dele, ele ainda pode atacar, defender ou descartá-la normalmente, a menos que uma carta afirme o contrário.
4. **Troca de Alvo:** O titereiro pode desvincular o controle de uma criatura e assumir o controle de outra, desde que pague o custo de 3 Pilhas de Fios novamente.

---

## 5. Exceções e Interações Notáveis

### 5.1 Lucy, Obra-Prima (NV3)
- **Autonomia Total**: Lucy é a única Marionete de linha evolutiva que **não depende do Marionetista** para ativar seu Especial.
- **Ativação Independente**: Requer apenas o descarte de 3 Pilhas Fios em qualquer campo, podendo ser ativado no seu turno ou no turno do adversário.
- **Capacidade**: Ativa o Efeito E o Especial de uma criatura aliada em campo e bloqueia compras de cartas do adversário no próximo turno.

### 5.2 Criação Secreta (Efeito Instantâneo) e Dano Residual
- *Criação Secreta* concede **+1** a todas as suas Marionetes durante o turno de ativação e cria 2 Pilhas de Fios.
- Ao final do turno, o bônus de +1 expira.
- **Regra de Morte por Dano Residual:**  
  Se uma Marionete possui Vida base 1, sobe para 2 pelo bônus de *Criação Secreta* e sofre 1 de dano em combate, ela sobrevive durante o turno com 1 ponto de vida restante. Porém, na fase final do turno, ao perder o bônus de +1, sua vida máxima/atual é reduzida a 0, sendo enviada imediatamente ao descarte.

---

## 6. Sumário de Regras Rápidas

```
[TURNO 0] ➔ Se deck for 100% Marionetes: tutorar Servan gratuitamente.
[ENTRADA] ➔ Servan entra no campo ➔ Cria 1 Pilha Fios.
[COMANDO] ➔ 1 Pilha Fios ➔ Ativa Especial de 1 Marionete (Prioridade alta!).
[CONTROLE] ➔ 3 Pilhas Fios ➔ Controla 1 criatura do oponente para atacar.
[DEFESA]  ➔ Criatura controlada NÃO defende para você.
[PROTEÇÃO]➔ Enquanto houver 1+ Marionete no campo, Servan é INDESTRUTÍVEL.
[RETORNO] ➔ Se Servan for ao descarte/Éther: descarte 1 Marionete da mão/campo para revivê-lo.
```
