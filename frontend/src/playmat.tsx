export type PlaymatCard =
  | { faceUp: false }
  | { faceUp: true; name: string; turnsInField?: number; powerLife?: string };

export interface PlaymatField {
  creatures: readonly (PlaymatCard | null)[];
  support: readonly (PlaymatCard | null)[];
  terrain?: PlaymatCard;
  deckCount?: number;
  discardCount?: number;
  etherCount?: number;
}

const slots = [1, 2, 3, 4];

function Slot({
  label, card, index, count, variant = "",
}: {
  label: string;
  card?: PlaymatCard | null;
  index?: number;
  count?: number;
  variant?: string;
}) {
  return (
    <div className={`zone ${variant}`} role="group" aria-label={index ? `${label} ${index}` : label}>
      {card ? (
        card.faceUp ? (
          <div className="field-card">
            <span className="field-card-name">{card.name}</span>
            {card.turnsInField !== undefined && (
              <span className="card-marker turns" aria-label={`Turnos em campo: ${card.turnsInField}`}>
                {card.turnsInField}
              </span>
            )}
            {card.powerLife !== undefined && (
              <span className="card-marker power-life" aria-label={`Força/Vida: ${card.powerLife}`}>
                {card.powerLife}
              </span>
            )}
          </div>
        ) : (
          <div className="field-card field-card--hidden" role="img" aria-label="Carta virada para baixo">
            <span aria-hidden="true">É</span>
          </div>
        )
      ) : (
        <>
          <span>{label}{index && label !== "Criatura" ? ` ${index}` : ""}</span>
          {index && label === "Criatura" ? <strong>{index}</strong> : null}
          {count !== undefined && <span>{count} {count === 1 ? "carta" : "cartas"}</span>}
        </>
      )}
    </div>
  );
}

export function PlayerField({ player, field, mirrored = false }: {
  player: string;
  field: PlaymatField;
  mirrored?: boolean;
}) {
  return (
    <section aria-label={player} className="field">
      <h2>{player}</h2>
      <div className={mirrored ? "field-grid field-grid--mirrored" : "field-grid"}>
        <div className="side-zones" role="group" aria-label="Terreno e Éther">
          <Slot label="Terreno" variant="terrain" card={field.terrain} />
          <Slot label="Éther" count={field.etherCount} />
        </div>
        <div className="rows">
          <div className="slot-row" aria-label="Criaturas" role="group">
            {slots.map((index) => (
              <Slot key={index} label="Criatura" index={index} card={field.creatures[index - 1]} />
            ))}
          </div>
          <div className="slot-row" aria-label="Efeitos e Pilhas" role="group">
            {slots.map((index) => (
              <Slot key={index} label="Efeito / Pilha" index={index} card={field.support[index - 1]} />
            ))}
          </div>
        </div>
        <div className="side-zones" role="group" aria-label="Descarte e Baralho">
          <Slot label="Descarte" count={field.discardCount} />
          <Slot label="Baralho" variant="deck" count={field.deckCount} />
        </div>
      </div>
    </section>
  );
}
