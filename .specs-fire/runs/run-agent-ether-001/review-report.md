# Revisão de código

A CLI e o motor compilam para módulos separados. O teste inicia a CLI real em um processo Node, com tempo limite, e verifica a saída. O lockfile registra as versões resolvidas. O YAML é uma dependência de desenvolvimento usada pelos scripts do FIRE.

A revisão dos arquivos alterados nesta execução não encontrou problemas que exigissem correção.
