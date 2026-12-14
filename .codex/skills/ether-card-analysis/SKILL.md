---
name: ether-card-analysis
description: Analisa textos completos, additional_info, imagens, edições, evolução e interações das cartas de Éther TCG em consultas, relatórios, listas e PDFs.
---

# Análise integral das cartas

Após ether-card-updates, transcreva a lista e valide as quantidades pela entrada original. Consulte o catálogo local com um dos comandos abaixo. A saída tem uma ficha por ID, sem repetir as cópias físicas.

- `python scripts/ether_cards.py --deck jsons/mare-alta.json` para uma exportação com cards e card_id, name ou id.
- `python scripts/ether_cards.py "Tritão Campeão" "Zumbi de Umbra" "Bartô, Negacionista"` para nomes da imagem, do PDF ou de cartas citadas em efeitos. Também aceita IDs completos.
- `python scripts/ether_cards.py --all` para auditar o catálogo inteiro. Filtre a saída por registro ao trabalhar com listas grandes.

## Antes de recomendar uma jogada

1. Resolva `conferir_edicao` pela imagem, ID, coleção, número e nome. Preserve versões distintas. Um número pode se repetir. Procure nomes truncados no catálogo e compare a arte antes de vincular. Verifique a frente da carta em image_url ou img_url_webp quando disponível.
2. Leia **todos os campos preenchidos**, sobretudo additional_info, description, special, effect, synergy, evolution, evolution_line, turns, class, type, level e power_life. Confira também variantes como additionalInformations em novas exportações. Separe exemplos, exceções, custos e zonas de notas editoriais ou promocionais. Compare updatedField, lastUpdatedWhen, updated_date e revisao. São indícios de edição, não o histórico completo nem datas de vigência.
3. Cruze orientacoes, imagem, manual, effect_data e evolution_data. O mapeamento pode ser incompleto. Não some duas vezes um texto repetido em description e effect. Procure bases pelo evolution_line das cartas anteriores e verifique se as cópias constam da lista. Consulte também adversários, alvos, recursos e cartas relacionadas ausentes da lista quando afetarem a conclusão.
4. Para cada interação identifique controlador, lado, zona de origem e destino, estado ativo ou em preparação, custo, condição, prioridade, janela, frequência e duração. Diferencie colocar de criar, derrota de descarte e envio, E de DEPOIS e PARA. Confira vagas, turnos completos, bônus próprios e alheios, dano persistente e escolhas do defensor.
5. Demonstre a linha legal, uma resposta adversária e o resultado se faltar um requisito. Recalcule os exemplos quando a ordem mudar. Exemplo: o Campeão usa os PV após as sinergias na entrada ativa ou após a compra nos turnos seguintes. Um Explorador baixado depois não altera o dano anterior. Para Esuriente, Fome criada pelo Ogro não paga a condição de colocação. Para Zumbi, consulte a exceção do Pântano antes de prometer retorno.
6. No relatório, explique as consequências concretas para abertura, sequenciamento, dano e matchups. Inclua as notas adicionais relevantes, conflitos e fontes das decisões. Não trate ausência de dados como confirmação de uma regra. Informe as hipóteses e use somente linhas sustentadas para estimar letal ou consistência.
