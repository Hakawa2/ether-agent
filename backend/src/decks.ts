import { readFile } from "node:fs/promises";

export interface CatalogCard {
  readonly id: string;
  readonly name: string;
  readonly type: string;
  readonly [field: string]: unknown;
}

export interface DeckEntry {
  readonly card: CatalogCard;
  readonly quantity: number;
}

export interface Deck {
  readonly name: string;
  readonly entries: readonly DeckEntry[];
  readonly size: number;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function hasText(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function isCatalogCard(value: unknown): value is CatalogCard {
  return isRecord(value) && hasText(value.id) && hasText(value.name) && hasText(value.type);
}

export function parseCatalog(input: unknown): ReadonlyMap<string, CatalogCard> {
  if (!isRecord(input) || !Array.isArray(input.cards)) {
    throw new Error("Catálogo inválido: campo cards ausente.");
  }
  const catalog = new Map<string, CatalogCard>();
  for (const card of input.cards) {
    if (!isCatalogCard(card)) {
      throw new Error("Carta do catálogo sem ID, nome ou tipo válido.");
    }
    if (catalog.has(card.id)) {
      throw new Error(`ID duplicado no catálogo: ${card.id}.`);
    }
    catalog.set(card.id, card);
  }
  return catalog;
}

export function parseDeck(input: unknown, catalog: ReadonlyMap<string, CatalogCard>): Deck {
  const exports = isRecord(input) ? Object.values(input) : [];
  const raw = exports[0];
  if (exports.length !== 1 || !isRecord(raw) || !hasText(raw.name) || !Array.isArray(raw.cards)) {
    throw new Error("Export inválido: esperado um baralho com nome e cartas.");
  }

  const copies = new Map<string, number>();
  const entries: DeckEntry[] = [];
  let size = 0;
  for (const row of raw.cards) {
    if (!isRecord(row) || !hasText(row.card_id)) {
      throw new Error("Entrada do baralho sem ID de carta válido.");
    }
    const card = catalog.get(row.card_id);
    if (!card) {
      throw new Error(`Carta desconhecida: ${row.card_id}.`);
    }
    const quantity = isRecord(row.quantity) ? row.quantity.parsedValue : row.quantity;
    if (typeof quantity !== "number" || !Number.isSafeInteger(quantity) || quantity < 1) {
      throw new Error(`Quantidade inválida para ${card.name}.`);
    }
    size += quantity;
    if (size > 60) {
      throw new Error("O baralho deve ter entre 36 e 60 cartas.");
    }
    if (card.type.trim().toLowerCase() !== "pilha") {
      const name = card.name.trim().normalize("NFC").toLowerCase();
      const count = (copies.get(name) ?? 0) + quantity;
      if (count > 3) {
        throw new Error(`Limite de três cópias excedido para ${card.name}.`);
      }
      copies.set(name, count);
    }
    entries.push({ card, quantity });
  }
  if (size < 36) {
    throw new Error("O baralho deve ter entre 36 e 60 cartas.");
  }
  return { name: raw.name.trim(), entries, size };
}

async function readJson(file: URL): Promise<unknown> {
  return JSON.parse(await readFile(file, "utf8"));
}

export async function loadInitialDecks(): Promise<readonly [Deck, Deck]> {
  const data = new URL("../../jsons/", import.meta.url);
  const [catalogInput, delirioInput, necroInput] = await Promise.all([
    readJson(new URL("todas-cartas.json", data)),
    readJson(new URL("deliriocoletivo-deck.json", data)),
    readJson(new URL("necrolock-deck.json", data)),
  ]);
  const catalog = parseCatalog(catalogInput);
  return [parseDeck(delirioInput, catalog), parseDeck(necroInput, catalog)];
}
