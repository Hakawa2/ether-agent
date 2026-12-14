---
name: ether-deck-report
description: Gera os PDFs de análise competitiva de Éther TCG com o padrão visual de Oceano e Zoa, capa de três cartas, estatísticas calculadas, mãos, combos, confrontos e consulta rápida.
---

# Guia de pilotagem

Use o gerador versionado. Não reescreva o layout nem o código dos gráficos para cada lista. Execute os comandos na raiz do repositório.

1. Aplique ether-card-updates e ether-card-analysis. Resolva nomes, quantidades, edições e níveis e aplique os comunicados aos exemplos. Registre fonte, data real e pendências de arbitragem. Prepare os eventos conforme ether-deck-stats.
2. Use `doc/exemplos/oceano-zoa.json` como contrato de dados. Crie um JSON de trabalho para a lista recebida. Substitua textos, cartas, eventos e créditos. Não reutilize cegamente as conclusões nem os números do exemplo. Use `title`, `label`, `author`, `card_count`, `cover` (esquerda, destaque, direita), `cards` (ID, quantidade e `role` breve), `plan`, `intro`, `summary`, `events`, `pages` e `sources`. Referencie cartas por nome inequívoco ou ID.
3. A capa, o inventário, a pizza e a tabela de abertura são automáticos. Em `pages`, forneça `tag`, `title`, `intro` e `blocks`. Blocos aceitos: texto (`text`), cabeçalho (`heading`), destaque (`note`), tabela (`table` com cabeçalho e 2 ou 3 colunas) ou jogada ilustrada (`cards` de uma a duas cartas, `heading` e `text`). Prefira três jogadas de até 300 caracteres por página.
4. Preserve a sequência do exemplo. Três mãos reais de seis cartas, abertura e Turno 0, combos e evoluções, combate e respostas, ajustes por confronto, consulta rápida e fontes. Mostre pré-requisitos e uma linha alternativa se a resposta rival funcionar. Valide as mãos contra as quantidades do deck.
5. Use as artes originais da lista em uma pasta local, nomeadas pelo ID do catálogo com extensão jpg, jpeg, png ou webp. O gerador tenta image_url do catálogo para as ausentes. As fontes tipográficas estão incluídas. Para reprodução offline forneça as imagens locais.
6. Instale `python -m pip install -r scripts/requirements-report.txt`. Gere com `python -B -m scripts.ether_report entrada.json guia.pdf --art pasta-das-artes`. Para repetir o exemplo, use `doc/exemplos/oceano-zoa.json` como entrada. A análise estratégica é conteúdo editorial do JSON. Toda a paginação, a tipografia, o inventário e as contas são executados pelo programa.
7. Renderize com `pdftoppm -scale-to 950 -png guia.pdf revisao`, inspecione todas as páginas e ajuste os textos em caso de quebra ruim. Entregue o PDF e um resumo das decisões de jogo. Se o pedido for somente de estatísticas, use o modo --stats.
