import fs from 'node:fs';

const colRaw = JSON.parse(fs.readFileSync(new URL('../jsons/minha-colecao.json', import.meta.url), 'utf8'));
const catalog = JSON.parse(fs.readFileSync(new URL('../jsons/todas-cartas.json', import.meta.url), 'utf8'));
const cardsById = new Map(catalog.cards.map((card) => [card.id, card]));
const collectionCards = Array.isArray(colRaw)
  ? colRaw.flatMap(({ cards }) => cards.map(({ card_id }) => cardsById.get(card_id))).filter(Boolean)
  : colRaw.cards;

console.log('Total cards in collection:', collectionCards.length);

// Group by type
const byType = {};
for (const c of collectionCards) {
  const t = c.type || 'Outro';
  byType[t] = (byType[t] || 0) + 1;
}
console.log('Types in collection:', byType);

// Look for cards with defense keywords: "bloque", "cancele", "defesa", "armadilha", "ativação", "vida", "cura", "proteg", "não sofre"
const defensiveCards = [];

for (const c of collectionCards) {
  const text = ((c.description || '') + ' ' + (c.effect || '') + ' ' + (c.special || '') + ' ' + (c.additional_info || '')).toLowerCase();
  const isTrap = (c.type && c.type.toLowerCase().includes('armadilha')) || text.includes('armadilha');
  const isActivation = (c.type && c.type.toLowerCase().includes('ativação')) || text.includes('efeito de ativação');
  const hasDefense = text.includes('cancele') || text.includes('não pode atacar') || text.includes('não sofre') || text.includes('bloque') || text.includes('defesa') || text.includes('ganhe') && text.includes('vida') || text.includes('prote');
  
  if (isTrap || isActivation || hasDefense) {
    defensiveCards.push({
      id: c.id,
      name: c.name,
      type: c.type,
      level: c.level,
      class: c.class,
      power_life: c.power_life,
      effect: c.effect,
      special: c.special,
      description: c.description
    });
  }
}

console.log('Defensive/Control candidates found:', defensiveCards.length);
defensiveCards.forEach(c => {
  console.log(`[${c.type}${c.level ? ' ' + c.level : ''}] ${c.name} (${c.class})`);
  if (c.description) console.log(`   Desc: ${c.description}`);
  if (c.effect) console.log(`   Effect: ${c.effect}`);
  if (c.special) console.log(`   Special: ${c.special}`);
});
