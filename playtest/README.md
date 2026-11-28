# Playtest & Simulador Neural de Duelos do Éther TCG

Ambiente de simulação automatizada e playtest competitivo de baralhos do **Éther TCG**, construído com base nas 4 skills oficiais:
1. [`ether-rules`](file:///c:/Users/Hakawa/workspace/agent-ether/.agents/skills/ether-rules/SKILL.md)
2. [`ether-turn-structure`](file:///c:/Users/Hakawa/workspace/agent-ether/.agents/skills/ether-turn-structure/SKILL.md)
3. [`ether-evolution-mechanics`](file:///c:/Users/Hakawa/workspace/agent-ether/.agents/skills/ether-evolution-mechanics/SKILL.md)
4. [`ether-glossary-keywords`](file:///c:/Users/Hakawa/workspace/agent-ether/.agents/skills/ether-glossary-keywords/SKILL.md)

---

## 📁 Estrutura de Arquivos

- **[`simulador.ps1`](file:///c:/Users/Hakawa/workspace/agent-ether/playtest/simulador.ps1)**: Script PowerShell de execução dos testes e duelos.
- **[`EtherSim.cs`](file:///c:/Users/Hakawa/workspace/agent-ether/playtest/EtherSim.cs)**: Motor de regras em C# e Avaliador de Estados com Pesos Neurais.
- **[`deck_oceano.json`](file:///c:/Users/Hakawa/workspace/agent-ether/jsons/playtest/deck_oceano.json)**: Baralho focado na máxima sinergia de Seres do Oceano (40 cartas).
- **[`deck_vampiro.json`](file:///c:/Users/Hakawa/workspace/agent-ether/jsons/playtest/deck_vampiro.json)**: Baralho focado no arquétipo de Vampiros / Sangue (40 cartas).
- **[`deck_oceano_guia.md`](file:///c:/Users/Hakawa/workspace/agent-ether/playtest/deck_oceano_guia.md)**: Guia tático detalhado com combos e linhas de evolução do Oceano.

---

## 🚀 Como Executar o Simulador

### 1. Duelo Narrado Detalhado (Passo a Passo)
Executa 1 partida narrando todas as decisões da IA (Mulligan, Turno 0, compras, ativações de Pilha, evoluções em slots, trades em combate e dano direto):

```powershell
powershell -ExecutionPolicy Bypass -File playtest/simulador.ps1 -DeckA "jsons/playtest/deck_oceano.json" -DeckB "jsons/playtest/deck_vampiro.json" -VerboseMatch
```

### 2. Simulação Monte Carlo (Torneio Estatístico)
Executa $N$ partidas (ex: 100 jogos) alternando quem começa primeiro para determinar com precisão qual baralho é superior:

```powershell
powershell -ExecutionPolicy Bypass -File playtest/simulador.ps1 -DeckA "jsons/playtest/deck_oceano.json" -DeckB "jsons/playtest/deck_vampiro.json" -TotalMatches 100
```

### 3. Testando Outras Classes
Você pode testar quaisquer dois baralhos JSON do workspace:

```powershell
powershell -ExecutionPolicy Bypass -File playtest/simulador.ps1 -DeckA "cards/fada/fada.json" -DeckB "cards/folclore/folclore.json" -TotalMatches 50
```

---

## 🧠 Arquitetura da IA (Avaliador Neural / Heurístico)

A cada fase, a IA calcula o valor de utilidade $V(Ação)$ para escolher a melhor jogada no momento:

- **Camada de Sinergia ($W = 6.0$)**: Prioriza colocar em campo criaturas que garantam bônus permanentes da classe (*Sinergia +1/+2*).
- **Camada de Evolução ($W = 5.0$)**: Identifica a oportunidade exata para subir de nível (NV1 $\rightarrow$ NV2 $\rightarrow$ NV3 $\rightarrow$ NVE).
- **Camada de Letal / Pressão ($W = 10.0$)**: Calcula oportunidade de letal direto nos Pontos de Vida (20 PV) ou ataque duplo/dobrado (*Zoa*, *Tritão Campeão*).
- **Camada de Controle de Mesa ($W = 4.5$)**: Ocupa os slots 1 a 4 da esquerda para a direita e realiza trocas favoráveis contra criaturas adversárias.
- **Camada de Compra ($W = 3.5$)**: Maximiza card advantage com efeitos de compra (*Sereia Espectral*, *Tritão Explorador*).
- **Camada de Recursos ($W = 3.0$)**: Gera Pilhas de Maré e Sangue para alimentar ativadores.
