---
name: ether-card-updates
description: Verifica erratas e interpretações oficiais antes de arbitrar interações, analisar decks ou gerar e revisar guias e PDFs de Éther TCG.
---

# Conferência de atualizações

1. Execute `python scripts/ether_cards.py --check` uma vez por análise. Consulte [Updates](https://ethertcg.com.br/Updates), abas Cartas e Atualizações, se houver diferença, falha ou dúvida. O HTML inicial pode conter só a navegação. A verificação lê os dados públicos da aplicação sem executar o JavaScript. Uma diferença na assinatura pode indicar troca de imagem ou formatação.
2. Leia `jsons/ether-updates.json`. Os comunicados são sínteses por nome, com grafias equivalentes e vínculos para regras compartilhadas. A data local indica a revisão desta cópia. Antes de generalizar uma regra, confira edição, título e alvo. Terrenos afetam por padrão o lado onde estão. Portal do Vazio e Câmara de Contenção são exceções quanto ao alcance, com beneficiários distintos. Diferencie isso de uma condição que verifica ambos os lados.
3. Se houver mudança, leia o conteúdo atual das duas abas, inclusive imagens. Reavalie títulos novos, removidos e alterados e as interações afetadas. Uma remoção não prova reversão. Se a versão online estiver indisponível, use a cópia local e declare a data e a limitação. Se houver conflito sem solução, exponha as leituras e deixe a conclusão dependente de arbitragem.
4. Aplique a orientação oficial específica antes do texto genérico do catálogo, da arte antiga e de mapeamentos do simulador no ponto que ela esclarece. Conserve os outros requisitos impressos. Use a skill ether-card-analysis para cruzar as demais fontes.
5. Atualize as linhas de jogo, prioridade de compra, mulligan, exemplos de dano, bloqueio, contagem e confrontos. Cite a URL e a data de conferência efetiva no relatório. Registre só os comunicados relevantes e explique qual decisão muda.

## Manutenção do índice

Para revisar as assinaturas, use `python -c "from scripts.ether_cards import notices, read_public_page; print(notices(read_public_page()))"`. Leia e interprete cada alteração antes de atualizar a síntese, os nomes do catálogo, a assinatura e a data. Nunca aprove uma assinatura sem revisar o conteúdo. Se a estrutura ou a segunda aba mudar, adapte a extração e os testes. Execute `python scripts/ether_cards.py --check --all` e confira os vínculos. Não edite o catálogo bruto para incorporar interpretações.
