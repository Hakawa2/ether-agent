---
name: ether-deck-stats
description: Gera o gráfico de pizza da composição e a tabela exata de probabilidades do mulligan para um deck de Éther, isoladamente ou dentro de um PDF de análise.
---

# Estatísticas de Éther

Trabalhe na raiz do Ether Agent. Use Python 3.9+ e instale as dependências com `python -m pip install -r scripts/requirements-report.txt`. Aplique primeiro as verificações de erratas e fichas do AGENTS.md. Para dados já conferidos na mesma análise, reutilize a lista.

1. Transcreva a imagem ou PDF para JSON ou use a exportação existente. Aceita `cards`, uma exportação numerada com um deck, ou uma lista de cartas repetidas. Quantidade é `quantity` inteira ou `quantity.parsedValue`. Uma entrada sem quantidade representa uma cópia. Prefira `card_id` do catálogo. Resolva edições ambíguas com a arte. Se o catálogo omitir o nível de uma criatura, confira a imagem e informe `level` na entrada.
2. Para análises personalizadas, consulte `doc/exemplos/oceano-zoa.json`. Defina `events` na raiz da lista normalizada com rótulos claros. Sem eventos, o programa calcula presença por carta. Os eventos de uma e duas NV1 vêm automaticamente.
3. Use `python -B -m scripts.ether_report entrada.json estatisticas.pdf --stats` para o arquivo isolado. Em um guia completo a mesma rotina é chamada automaticamente. Não digite percentuais manualmente.
4. Confira a contagem da legenda e o total físico. Cada cópia entra exatamente uma vez, por nível de criatura ou tipo de suporte. As variantes de Terreno são agrupadas. A tabela descreve a mão atual, sem acumular as tentativas nem supor que uma carta pode ser ativada.

Exemplo de evento para Campeão junto de pelo menos duas cartas do grupo indicado:

```json
{"label":"Campeão e dois Tritões de base","all":[{"any":["Tritão Campeão"]},{"any":["Tritão Aprendiz","Tritão Guerreiro"],"min":2}]}
```

Cada condição de `all` deve ser satisfeita. `any` reúne nomes ou IDs e `min` conta cópias físicas, por padrão uma. Use condições distintas para exigir peças diferentes. Se grupos se sobrepõem, uma carta pode cumprir ambos. O programa conta subconjuntos com coeficientes binomiais e só arredonda ao exibir. Use os números gerados também no texto da análise.
