# Auditoria dos decks iniciais

Foram conferidos os dois exports, com 36 cartas e 19 linhas cada, contra o [catálogo local](../jsons/todas-cartas.json). A tabela relaciona os IDs exatos do catálogo aos cenários da [matriz](matriz-regras.md). As quantidades mostram cópias em Novo delírio (ND) e NecroLock (NL). Os textos resumem os comportamentos a cobrir. Pendências de interpretação seguem para revisão antes da implementação de cada comportamento afetado.

| Nº e carta | ID do catálogo | ND / NL | Matriz | Cenário ou pendência |
| --- | --- | --- | --- | --- |
| 451 Véu da Guardiã | `6997ca70278ec2b1be01a998` | 2 / 0 | 02.07 | Armadilha. O registro descreve a preparação, mas não informa o efeito executado. |
| 127 Eco do Abismo | `692bba7f0d78f8c124fac7fa` | 1 / 1 | 02.06, 09.05, 09.11 | No próprio turno, descarte rival e compra. Depois descarta a fonte. Ativação não anulável. |
| 378 Beira do Rio | `698f4f2aa819a52c8c32c837` | 2 / 0 | 02.05, 09.09 | Gera Pesadelo quando ataca os PV rivais. Habilita a compra da Criança da Lagoa. |
| 234 Recuperação Óssea | `692bba7f0d78f8c124fac7ec` | 1 / 1 | 02.06, 09.11 | Compra duas e depois descarta a fonte. Pode ser anulada. |
| 379 Homem do Saco | `698e2f885abd036955a1d7d1` | 1 / 1 | 02.07, 09.05, 09.11 | Descarta criatura. Retorna à mão com três criaturas rivais ativas. Conferir a janela e a ordem de descarte da fonte. |
| 237 Viajante do Éther | `692bba7f0d78f8c124fac884` | 1 / 0 | 02.06, 09.06, 09.11 | Envia NV1 do campo ao Éther e depois descarta criatura da própria mão. |
| 307 Casa das Esculturas | `6abaa3c8288511b70de0bc39` | 2 / 0 | 02.05 | Terreno em qualquer campo. Habilita a proteção da Gata Escultora. O registro só descreve a colocação. |
| 236 Eco do Vazio | `692bba7f0d78f8c124fac7eb` | 1 / 1 | 02.06, 09.06, 09.11, 09.12 | Envia carta própria do campo ao Éther e depois dá +2 a criatura própria ativa. A fonte vai ao descarte após ativar. |
| 133 Fada Aprendiz | `692bba7f0d78f8c124fac7fe` | 1 / 0 | 02.02, 07.02, 07.03 | Compra, modificador por Arcano e Sinergia Místico. Evolução para Fada Tutora, ausente nos dois decks. |
| 224 Sereia Espectral | `6a5ae55bd6945b6a29ee1694` | 3 / 0 | 02.02, 07.01, 07.02 | Compra condicionada a Maré em qualquer campo. Descarte ativa NV2 em preparação. Conferir alcance da exceção à preparação e aos requisitos. |
| 205 Servo Ossífero | `692bba7f0d78f8c124fac809` | 2 / 3 | 07.03, 09.12 | Especial de compra e modificador por Celestiais. Evolui para Bruxa da Penumbra por descarte presenciado ou Ossos. |
| 221 Protetor das Matas | `698f581335f7b8f257eddacc` | 3 / 0 | 02.02, 07.02, 09.12 | Ganho de PV, modificador por Ciência e Sinergia Folclore. Evolução requer turnos ou PV baixos. Alvo ausente nos dois decks. |
| 94 Criança da Mata | `692bba7f0d78f8c124fac83f` | 3 / 3 | 02.02, 07.02, 09.11 | Descarte próprio como custo para descarte rival, modificador por Ciência e Sinergia Folclore. Evolução por turnos ou Híbrido no próprio campo. Alvo ausente. |
| 360 Criança da Lagoa | `698e2b676290ca7e5021aaef` | 3 / 0 | 02.02, 02.05, 07.02 | Compra com Beira do Rio em qualquer campo e Sinergia Folclore. Evolui para Homem do Lago por turnos ou outra Criança da Lagoa em campo. |
| 253 Goblin Explosivo | `69ec08e36481009cc0cc5b1f` | 3 / 0 | 06.04, 07.03, 09.05 | Aplica −1 ao declarar ataque. Especial descarta duas Pilhas Moeda. Evolução presenciando quatro descartes de Moeda para carta ausente. |
| 371 Menino Exilado | `698e31f8316160d98d34e5cc` | 2 / 2 | 02.02, 07.02, 09.05, 09.11 | Descarta NV1 do campo como custo para +1 próprio. Sinergia Vazio. Evolução por turnos para carta ausente. |
| 297 Gata das Poesias | `6abac5af9e1fcc03d8999997` | 2 / 3 | 02.02, 07.01, 07.03 | Compra e conta Aplausos por Saltimbancos nos campos e descarte. Evolui para Gata Escultora com três Aplausos em qualquer campo. |
| 502 Gata Escultora | `6abaa50693d9291f7a174ede` | 1 / 0 | 02.05, 07.01, 09.12 | Casa das Esculturas impede descarte pelo rival. Perda de PV dispara +2 nas próprias criaturas ativas. Evolução seguinte ausente. |
| 361 Homem do Lago | `698e2efa31fb90e7708d329b` | 2 / 0 | 02.02, 07.02, 09.07 | Protege PV contra dano direto de Efeito ou Especial de criaturas. Sinergia Folclore. Evolução seguinte ausente. |
| 203 Irradis, Mãe Cadavérica | `69716addfb7903ae156d325b` | 0 / 1 | 07.01, 09.10, 09.11 | Com Ossário, descarta Ossos próprios e depois ataca PV. Despertar para Dona da Beleza usa a palavra substituir. Confirmar o destino da base. |
| 211 Irradis, Dona da Beleza | `692bba7f0d78f8c124fac836` | 0 / 1 | 07.01, 09.07, 09.10, 09.11 | Dano em área de duas vezes os Ossos do campo, seguido do descarte dos Ossos. Especial não anulável. Ascendente exige condições da NV3 e perda de 2 PV. |
| 57 Abraço da Noite | `695c41077bf719c4430c298c` | 0 / 2 | 02.06, 09.06, 09.11 | Envia NV1 rival ao Éther e perde 2 PV como ações dependentes. Depois descarta a fonte. Ativação não anulável. |
| 291 Pântano Sussurante | `692bba7f0d78f8c124fac8a3` | 0 / 2 | 02.05, 08.01, 09.08 | Aplica −1 a uma criatura por turno na entrada. Conferir o limite com múltiplas entradas e a classificação Terreno/Noite. |
| 228 Ossário Subterrâneo | `692bba7f0d78f8c124fac7d1` | 0 / 2 | 02.05, 07.03, 09.05 | Descarte da própria mão a cada turno. Conferir se Terreno/Ossário satisfaz a referência a Ossário nas cartas e a janela exata. |
| 206 Bruxa da Penumbra | `692bba7f0d78f8c124fac875` | 0 / 2 | 07.02, 07.03, 09.06, 09.12 | Modificador por Celestiais. Ganho de PV por carta própria no Éther. Evolução para Irradis, Mãe Cadavérica por turnos ou três Ossos ativos. |
| 212 Viajante Dos Ossos | `6a5ae5a24dc49462edbf697e` | 0 / 2 | 07.03, 09.05, 09.11 | Modificador por Celestiais. Move Pilhas próprias ao descarte, depois recebe +1. Evolui para Bruxa por descarte presenciado ou Ossos. |
| 197 Colecionador De Ossos | `699921e6dd51bf21238e150d` | 0 / 3 | 02.03, 07.02, 07.03, 09.02 | Cria Ossos ao colocar criatura própria. Modificador por Celestiais. Evolução por turnos ou Ossos para alvo ausente. |
| 453 Zumbi de Umbra | `697abb94ac2c33c59b980942` | 0 / 2 | 07.02, 09.04, 09.10 | Retorna ativo com +1 permanente ao ser derrotado. Conferir o retorno quando não houver slot disponível. Evolução de substituição para alvo ausente. |
| 274 Ogro dos Crânios | `692bba7f0d78f8c124fac7cd` | 0 / 3 | 02.03, 07.03, 09.04, 09.05 | Cria um Osso e ganha +1 quando outra criatura própria sai do campo ao descarte. Evolui para Ogro dos Cem Dentes por duas derrotas ou descartes próprios. |
| 279 Ogro dos Cem Dentes | `692bba7f0d78f8c124fac89c` | 0 / 1 | 02.03, 07.03, 09.05 | Cria dois Ossos. Com Ossário, descarta uma carta rival. Evolução presenciando duas derrotas ou descartes próprios para alvo ausente. |

## Interações entre cartas

### Cobertura executável de efeitos

Recuperação Óssea, Viajante do Éther e Abraço da Noite usam definições tipadas no mesmo resolvedor. O piloto usa cinco ações. O Eco do Abismo ainda usa o fluxo de escolha adversária existente e é candidato para a migração das ações com resposta de outro jogador.

O motor já executa a compra de entrada da Gata das Poesias (#297), a compra condicional de entrada da Criança da Lagoa (#360) e a compra seguida de descarte da Recuperação Óssea (#234), nesta última sem janela de resposta para anulação. Os Especiais, as Sinergias e os demais gatilhos dessas cartas seguem pendentes.

Abraço da Noite (#57) exige selecionar uma NV1 adversária ativa e validar a perda de 2 PV antes de mover a criatura ao Éther. Com alvo e perda válidos, o motor executa as duas mudanças juntas e depois descarta a fonte. A adjudicação da vitória por perda de PV pertence ao item de combate e vitória.

Viajante do Éther (#237) permite selecionar uma NV1 ativa de qualquer lado e uma criatura na própria mão. O teste cobre o descarte quando nenhum alvo pode ser enviado, conforme “DEPOIS”. A janela de resposta à anulação continua pendente.

Eco do Abismo (#127) exige o próprio turno. O adversário escolhe duas cartas distintas da própria mão e/ou do próprio campo, em qualquer combinação dessas zonas. Depois da seleção válida, o ativador compra uma carta e, em seguida, descarta a fonte. Quando é impossível descartar as duas, o descarte e a compra são omitidos conforme “E”, e “DEPOIS” ainda descarta a fonte. O motor aceita e testa as três combinações de zonas.

Eco do Vazio (#236) envia a carta própria escolhida ao Éther e aplica +2 a uma criatura ativa que permaneça no próprio campo, se houver. A anulação está pendente. Homem do Saco (#379) resolve o descarte de uma criatura ativa e verifica o retorno à mão após o descarte. O tratamento de criaturas empilhadas depende da implementação de evoluções.

Ogro dos Crânios (#274) cria um marcador público de Ossos na entrada. A representação provisória conta marcadores separadamente das cartas físicas de Pilha e preserva a jogada compartilhada. A ocupação de slots por marcadores, seu consumo e os efeitos que verificam o total seguem para validação com P08.

Colecionador De Ossos (#197), quando já ativo, cria um marcador se outra criatura NV1 for colocada no seu campo. O efeito contínuo resolve antes da criação própria do Ogro dos Crânios. Permanece pendente se a própria colocação do Colecionador ou a colocação de uma carta virada para baixo dispara o efeito.

O motor já aplica a ordem do §8 quando Pântano Sussurrante (#291) concorre com a compra de entrada da Gata das Poesias. Nesta implementação, cada Terreno aplica seu modificador uma vez por número de turno. Quando dois Pântanos concorrem, os efeitos dessa prioridade e os inferiores ficam pendentes. O desempate e a revisão da janela exata de múltiplas entradas seguem registrados na matriz.

A janela de defesa, as respostas de anulação e os demais efeitos ainda precisam de implementação. O catálogo não fornece o efeito executado de Véu da Guardiã (#451).

- **Folclore em Novo delírio**. Beira do Rio habilita a compra da Criança da Lagoa. Duas Crianças da Lagoa podem satisfazer a alternativa à contagem de turnos para Homem do Lago. Verificar Sinergias próprias e a proteção do jogador contra dano direto de Efeito e Especial.
- **Saltimbancos em ambos os decks**. Gata das Poesias conta criaturas dos dois campos e do descarte para Aplausos. Em Novo delírio, testar a evolução para Gata Escultora e a proteção por Casa das Esculturas em qualquer campo. Confirmar a titularidade dos Aplausos e a contabilização de perdas de PV na mesma janela.
- **Ossos em NecroLock**. Testar a criação de Ossos por Colecionador e Ogros, a remoção pelo Viajante, as condições da Bruxa e a cadeia das Irradis. Conferir a relação de Ossário Subterrâneo com as referências a Ossário e o destino da base ao usar Despertar.
- **Descarte e Éther no confronto**. Eco do Abismo, Homem do Saco, Criança da Mata e Menino Exilado exercitam descarte de origens distintas. Abraço da Noite e Viajante do Éther exercitam E/PARA/DEPOIS em conjunto com as regras de envio e descarte. Distinguir efeitos anuláveis dos explicitamente não anuláveis.
- **Preparação e ausência de recursos**. Nenhum dos exports inclui cartas de Pilha. Ossos podem ser criados pelas cartas do NecroLock. Verificar condições de ausência de Moeda, Livro e Maré e a ativação por descarte da Sereia antes de definir a cobertura da partida.
