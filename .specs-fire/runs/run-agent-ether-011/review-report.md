# Revisão

O adaptador usa projeção explícita e conserva o estado completo no Node. A revisão da sessão evita reaplicar comandos repetidos ou usar índices de uma mão antiga. Sessões são mantidas em memória e a API escuta apenas no loopback. A UI usa importação de tipos e o motor fica fora do bundle.
