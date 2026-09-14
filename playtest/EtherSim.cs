using System;
using System.Collections.Generic;
using System.Linq;

namespace EtherSim
{
    public class Card
    {
        public string Id { get; set; }
        public string Number { get; set; }
        public string Name { get; set; }
        public string Class { get; set; }
        public string Type { get; set; }
        public string Level { get; set; }
        public int PowerLife { get; set; }
        public string EvolutionLine { get; set; }
        public string Special { get; set; }
        public string Effect { get; set; }
        public string Synergy { get; set; }
        public string Evolution { get; set; }
        public string Description { get; set; }
    }

    public class BoardCreature
    {
        public Card TopCard { get; set; }
        public List<Card> Stack { get; set; }
        public int CurrentPower { get; set; }
        public int TurnsInField { get; set; }
        public bool InPreparation { get; set; }
        public bool HasAttackedThisTurn { get; set; }
        public int SlotIndex { get; set; }

        public BoardCreature(Card card, int slot)
        {
            TopCard = card;
            Stack = new List<Card>();
            Stack.Add(card);
            CurrentPower = card.PowerLife > 0 ? card.PowerLife : 1;
            TurnsInField = 0;
            InPreparation = true;
            HasAttackedThisTurn = false;
            SlotIndex = slot;
        }

        public void Evolve(Card newLevel)
        {
            Stack.Add(newLevel);
            TopCard = newLevel;
            CurrentPower = newLevel.PowerLife > 0 ? newLevel.PowerLife : CurrentPower + 1;
        }
    }

    public class PlayerState
    {
        public string Name { get; set; }
        public int PV { get; set; }
        public List<Card> Hand { get; set; }
        public List<Card> Deck { get; set; }
        public List<Card> Graveyard { get; set; }
        public List<Card> EtherZone { get; set; }
        public BoardCreature[] Slots { get; set; }
        public Dictionary<string, int> Piles { get; set; }
        public Dictionary<string, int> SynergyAccumulated { get; set; }
        public Card ActiveTerrain { get; set; }
        public bool SkipNextAttack { get; set; }

        public PlayerState(string name, List<Card> deckCards, Random rng)
        {
            Name = name;
            PV = 20;
            Hand = new List<Card>();
            Deck = deckCards.OrderBy(x => rng.Next()).ToList();
            Graveyard = new List<Card>();
            EtherZone = new List<Card>();
            Slots = new BoardCreature[4];
            Piles = new Dictionary<string, int>(StringComparer.OrdinalIgnoreCase);
            SynergyAccumulated = new Dictionary<string, int>(StringComparer.OrdinalIgnoreCase);
            ActiveTerrain = null;
            SkipNextAttack = false;

            Piles["Mare"] = 0;
            Piles["Sangue"] = 0;
            Piles["Tridente"] = 0;
            Piles["Fios"] = 0;
            Piles["Moeda"] = 0;
        }

        public int GetFirstEmptySlot()
        {
            for (int i = 0; i < 4; i++)
            {
                if (Slots[i] == null) return i;
            }
            return -1;
        }

        public int GetSynergyBonus(string cardClass)
        {
            if (string.IsNullOrEmpty(cardClass)) return 0;
            int total = 0;
            foreach (var kvp in SynergyAccumulated)
            {
                if (cardClass.IndexOf(kvp.Key, StringComparison.OrdinalIgnoreCase) >= 0)
                {
                    total += kvp.Value;
                }
            }
            return total;
        }

        public int GetEffectivePower(BoardCreature bc)
        {
            if (bc == null || bc.TopCard == null) return 0;
            int baseP = bc.CurrentPower;
            int syn = GetSynergyBonus(bc.TopCard.Class);
            int condBuff = 0;

            string eff = (bc.TopCard.Effect ?? "") + " " + (bc.TopCard.Special ?? "");
            if (eff.IndexOf("Maré", StringComparison.OrdinalIgnoreCase) >= 0 || eff.IndexOf("Mare", StringComparison.OrdinalIgnoreCase) >= 0)
            {
                if (Piles.ContainsKey("Mare") && Piles["Mare"] > 0)
                {
                    if (eff.Contains("+3")) condBuff += 3;
                    else if (eff.Contains("+2")) condBuff += 2;
                    else if (eff.Contains("+1")) condBuff += 1;
                }
            }

            if (ActiveTerrain != null && ActiveTerrain.Description != null)
            {
                if (ActiveTerrain.Description.IndexOf("Oceano", StringComparison.OrdinalIgnoreCase) >= 0 &&
                    (bc.TopCard.Class ?? "").IndexOf("Oceano", StringComparison.OrdinalIgnoreCase) >= 0)
                {
                    condBuff += 1;
                }
            }

            return Math.Max(1, baseP + syn + condBuff);
        }
    }

    public class MatchLog
    {
        public List<string> Lines { get; set; }
        public bool Verbose { get; set; }

        public MatchLog()
        {
            Lines = new List<string>();
            Verbose = false;
        }

        public void Add(string msg)
        {
            if (Verbose) Lines.Add(msg);
        }
    }

    public class MatchResult
    {
        public string Winner { get; set; }
        public string WinReason { get; set; }
        public int TotalTurns { get; set; }
        public Dictionary<string, int> DamageDealt { get; set; }
        public Dictionary<string, int> CardsPlayed { get; set; }
        public List<string> CombatLog { get; set; }

        public MatchResult()
        {
            DamageDealt = new Dictionary<string, int>();
            CardsPlayed = new Dictionary<string, int>();
            CombatLog = new List<string>();
        }
    }

    public class NeuralAI
    {
        public static void PerformMulligan(PlayerState p, MatchLog log)
        {
            int nv1Count = p.Hand.Count(c => c.Level == "NV1" && c.Type == "Criatura");
            if (nv1Count == 0 && p.Deck.Count >= 5)
            {
                log.Add(string.Format("  [IA - {0}] Mao inicial sem criatura NV1. Executando MULLIGAN estrategico.", p.Name));
                var oldHand = new List<Card>(p.Hand);
                p.Hand.Clear();
                p.Deck.AddRange(oldHand);
                var rng = new Random();
                p.Deck = p.Deck.OrderBy(x => rng.Next()).ToList();
                for (int i = 0; i < 5 && p.Deck.Count > 0; i++)
                {
                    p.Hand.Add(p.Deck[0]);
                    p.Deck.RemoveAt(0);
                }
            }
        }

        public static void ExecuteTurn(PlayerState active, PlayerState opp, int turnNum, MatchLog log, MatchResult res)
        {
            log.Add(string.Format("\n--- Turno {0} | Jogador: {1} (PV: {2} | Mao: {3} | Deck: {4}) ---", turnNum, active.Name, active.PV, active.Hand.Count, active.Deck.Count));

            // 1. Draw Phase
            if (active.Deck.Count == 0)
            {
                log.Add(string.Format("  [DECK OUT] {0} precisou comprar mas seu baralho esta vazio!", active.Name));
                res.Winner = opp.Name;
                res.WinReason = "Deck Out (Sem cartas para comprar)";
                return;
            }
            Card drawn = active.Deck[0];
            active.Deck.RemoveAt(0);
            active.Hand.Add(drawn);
            log.Add(string.Format("  [Compra] {0} comprou: {1} ({2}{3})", active.Name, drawn.Name, drawn.Type, string.IsNullOrEmpty(drawn.Level) ? "" : " " + drawn.Level));

            // 2. Standby / Preparation Phase
            for (int i = 0; i < 4; i++)
            {
                var bc = active.Slots[i];
                if (bc != null)
                {
                    bc.TurnsInField++;
                    bc.HasAttackedThisTurn = false;
                    if (bc.InPreparation && bc.TurnsInField >= 1)
                    {
                        bc.InPreparation = false;
                        log.Add(string.Format("  [Ativacao] Slot {0}: {1} completou a preparacao e esta ATIVA!", i + 1, bc.TopCard.Name));

                        if (!string.IsNullOrEmpty(bc.TopCard.Synergy))
                        {
                            RegisterSynergy(active, bc.TopCard, log);
                        }
                    }

                    if (!bc.InPreparation)
                    {
                        if (bc.TopCard.Special != null && bc.TopCard.Special.IndexOf("cure suas criaturas", StringComparison.OrdinalIgnoreCase) >= 0)
                        {
                            log.Add(string.Format("  [Especial] {0}: Regenerou +1 de vida em todas as criaturas aliadas.", bc.TopCard.Name));
                            for (int k = 0; k < 4; k++)
                            {
                                if (active.Slots[k] != null) active.Slots[k].CurrentPower += 1;
                            }
                        }
                    }
                }
            }

            // 3. Main Phase - Neural Action Selection
            bool actionTaken = true;
            int safeguard = 0;
            while (actionTaken && safeguard++ < 15)
            {
                actionTaken = false;

                // A. Play Piles
                var pileCard = active.Hand.FirstOrDefault(c => c.Type == "Pilha");
                if (pileCard != null)
                {
                    string pileName = pileCard.Name.IndexOf("Mar", StringComparison.OrdinalIgnoreCase) >= 0 ? "Mare" : "Sangue";
                    if (!active.Piles.ContainsKey(pileName)) active.Piles[pileName] = 0;
                    active.Piles[pileName]++;
                    active.Hand.Remove(pileCard);
                    log.Add(string.Format("  [Pilha] {0} jogou Pilha: {1} (Total ativo: {2})", active.Name, pileCard.Name, active.Piles[pileName]));

                    for (int s = 0; s < 4; s++)
                    {
                        var bc = active.Slots[s];
                        if (bc != null && !bc.InPreparation && bc.TopCard.Name.IndexOf("Gigante Protetor", StringComparison.OrdinalIgnoreCase) >= 0)
                        {
                            opp.SkipNextAttack = true;
                            log.Add(string.Format("  [Especial Gigante Protetor] Colocou Mare! {0} NAO podera atacar no proximo turno!", opp.Name));
                        }
                    }

                    actionTaken = true;
                    continue;
                }

                // B. Play Terrain
                var terrain = active.Hand.FirstOrDefault(c => c.Type != null && c.Type.IndexOf("Terreno", StringComparison.OrdinalIgnoreCase) >= 0);
                if (terrain != null && active.ActiveTerrain == null)
                {
                    active.ActiveTerrain = terrain;
                    active.Hand.Remove(terrain);
                    log.Add(string.Format("  [Terreno] {0} ativou Terreno: {1}", active.Name, terrain.Name));
                    actionTaken = true;
                    continue;
                }

                // C. Neural Evolution Evaluation
                bool evolved = false;
                for (int s = 0; s < 4; s++)
                {
                    var bc = active.Slots[s];
                    if (bc != null && !bc.InPreparation)
                    {
                        var evoCard = active.Hand.FirstOrDefault(c =>
                            c.Type == "Criatura" &&
                            (c.Level == "NV2" || c.Level == "NV3" || c.Level == "NVE") &&
                            CanEvolve(bc, c, active));

                        if (evoCard != null)
                        {
                            bc.Evolve(evoCard);
                            active.Hand.Remove(evoCard);
                            log.Add(string.Format("  [EVOLUCAO] Slot {0}: {1} evoluiu para [{2}] {3} (Poder: {4})!", s + 1, bc.Stack[bc.Stack.Count - 2].Name, evoCard.Level, evoCard.Name, active.GetEffectivePower(bc)));

                            if (!string.IsNullOrEmpty(evoCard.Synergy))
                            {
                                RegisterSynergy(active, evoCard, log);
                            }

                            if (evoCard.Effect != null && evoCard.Effect.IndexOf("compre 2 cartas", StringComparison.OrdinalIgnoreCase) >= 0)
                            {
                                if (active.Piles.ContainsKey("Mare") && active.Piles["Mare"] > 0)
                                {
                                    for (int d = 0; d < 2 && active.Deck.Count > 0; d++)
                                    {
                                        var cd = active.Deck[0];
                                        active.Deck.RemoveAt(0);
                                        active.Hand.Add(cd);
                                        log.Add(string.Format("  [Efeito Sereia Espectral] Comprou: {0}", cd.Name));
                                    }
                                }
                            }

                            evolved = true;
                            actionTaken = true;
                            break;
                        }
                    }
                }
                if (evolved) continue;

                // D. Play NV1 Creature into left-most empty slot (Rule: 1 -> 2 -> 3 -> 4)
                int emptySlot = active.GetFirstEmptySlot();
                if (emptySlot != -1)
                {
                    var nv1 = active.Hand.FirstOrDefault(c => c.Type == "Criatura" && c.Level == "NV1");
                    if (nv1 != null)
                    {
                        active.Slots[emptySlot] = new BoardCreature(nv1, emptySlot);
                        active.Hand.Remove(nv1);
                        log.Add(string.Format("  [Criatura] {0} colocou [{1}] {2} no Slot {3} (em preparacao).", active.Name, nv1.Level, nv1.Name, emptySlot + 1));

                        if (nv1.Effect != null && nv1.Effect.IndexOf("Compre uma carta", StringComparison.OrdinalIgnoreCase) >= 0 && active.Deck.Count > 0)
                        {
                            var cd = active.Deck[0];
                            active.Deck.RemoveAt(0);
                            active.Hand.Add(cd);
                            log.Add(string.Format("  [Efeito Tritao Explorador] Comprou: {0}", cd.Name));
                        }

                        actionTaken = true;
                        continue;
                    }
                }

                // E. Play Removal/Activation Effects
                var effectCard = active.Hand.FirstOrDefault(c => c.Type != null && c.Type.IndexOf("Efeito", StringComparison.OrdinalIgnoreCase) >= 0);
                if (effectCard != null)
                {
                    if (effectCard.Name.IndexOf("Afogamento", StringComparison.OrdinalIgnoreCase) >= 0 && active.Piles.ContainsKey("Mare") && active.Piles["Mare"] > 0)
                    {
                        for (int oppSlot = 0; oppSlot < 4; oppSlot++)
                        {
                            var oppBc = opp.Slots[oppSlot];
                            if (oppBc != null && oppBc.TopCard.Level == "NV1")
                            {
                                log.Add(string.Format("  [Efeito Afogamento] Destruiu criatura NV1 adversaria: {0} no Slot {1}!", oppBc.TopCard.Name, oppSlot + 1));
                                opp.Graveyard.AddRange(oppBc.Stack);
                                opp.Slots[oppSlot] = null;
                                active.Hand.Remove(effectCard);
                                active.Graveyard.Add(effectCard);
                                actionTaken = true;
                                break;
                            }
                        }
                    }
                }
            }

            // 4. Combat Phase
            if (active.SkipNextAttack)
            {
                log.Add(string.Format("  [Combate] {0} esta sob efeito de bloqueio e nao pode atacar neste turno.", active.Name));
                active.SkipNextAttack = false;
            }
            else
            {
                for (int s = 0; s < 4; s++)
                {
                    var attacker = active.Slots[s];
                    if (attacker != null && !attacker.InPreparation && !attacker.HasAttackedThisTurn)
                    {
                        attacker.HasAttackedThisTurn = true;
                        int atkPower = active.GetEffectivePower(attacker);

                        bool directAttack = false;
                        string special = attacker.TopCard.Special ?? "";

                        if (special.IndexOf("Ataque direto", StringComparison.OrdinalIgnoreCase) >= 0 ||
                            special.IndexOf("Ataque diretamente", StringComparison.OrdinalIgnoreCase) >= 0)
                        {
                            directAttack = true;
                        }

                        var oppBlockers = opp.Slots.Where(b => b != null && !b.InPreparation).ToList();
                        if (oppBlockers.Count == 0)
                        {
                            directAttack = true;
                        }

                        if (directAttack)
                        {
                            int dmg = atkPower;
                            if (special.IndexOf("dano dobrado", StringComparison.OrdinalIgnoreCase) >= 0)
                            {
                                dmg *= 2;
                                log.Add(string.Format("  [GOLPE CRITICO] {0} ativou DANO DOBRADO!", attacker.TopCard.Name));
                            }

                            opp.PV -= dmg;
                            log.Add(string.Format("  [Ataque Direto] Slot {0}: {1} (Forca: {2}) atacou DIRETAMENTE os Pontos de Vida de {3}! Causou {4} de dano! ({5} PV: {6})", s + 1, attacker.TopCard.Name, atkPower, opp.Name, dmg, opp.Name, Math.Max(0, opp.PV)));

                            if (!res.DamageDealt.ContainsKey(attacker.TopCard.Name)) res.DamageDealt[attacker.TopCard.Name] = 0;
                            res.DamageDealt[attacker.TopCard.Name] += dmg;

                            if (opp.PV <= 0)
                            {
                                log.Add(string.Format("\n[VITORIA] {0} reduziu os Pontos de Vida de {1} a 0!", active.Name, opp.Name));
                                res.Winner = active.Name;
                                res.WinReason = "Reduziu PV adversario a 0";
                                return;
                            }
                        }
                        else
                        {
                            var target = oppBlockers.OrderBy(b => b.CurrentPower).First();
                            int defPower = opp.GetEffectivePower(target);

                            log.Add(string.Format("  [Combate] Slot {0}: {1} ({2}) atacou {3} ({4}) no Slot {5}!", s + 1, attacker.TopCard.Name, atkPower, target.TopCard.Name, defPower, target.SlotIndex + 1));

                            if (target.TopCard.Special != null && target.TopCard.Special.IndexOf("Reacao", StringComparison.OrdinalIgnoreCase) >= 0)
                            {
                                attacker.CurrentPower -= atkPower;
                                log.Add(string.Format("  [Reacao Batoides da Tivia] Refletiu {0} de dano de volta em {1}!", atkPower, attacker.TopCard.Name));
                            }

                            target.CurrentPower -= atkPower;
                            attacker.CurrentPower -= defPower;

                            if (target.CurrentPower <= 0)
                            {
                                log.Add(string.Format("  [Derrota] {0} do {1} foi derrotado!", target.TopCard.Name, opp.Name));
                                opp.Graveyard.AddRange(target.Stack);
                                opp.Slots[target.SlotIndex] = null;
                            }

                            if (attacker.CurrentPower <= 0)
                            {
                                log.Add(string.Format("  [Derrota] {0} do {1} foi derrotado no contra-ataque!", attacker.TopCard.Name, active.Name));
                                active.Graveyard.AddRange(attacker.Stack);
                                active.Slots[s] = null;
                            }
                        }
                    }
                }
            }
        }

        private static bool CanEvolve(BoardCreature bc, Card evo, PlayerState player)
        {
            if (bc.TopCard.Level == "NV1" && evo.Level == "NV2")
            {
                if (!string.IsNullOrEmpty(bc.TopCard.EvolutionLine) && evo.Name.IndexOf(bc.TopCard.EvolutionLine, StringComparison.OrdinalIgnoreCase) >= 0) return true;
                if (bc.TurnsInField >= 2) return true;
                if (player.Piles.ContainsKey("Mare") && player.Piles["Mare"] >= 2) return true;
                if (player.Piles.ContainsKey("Sangue") && player.Piles["Sangue"] >= 2) return true;
            }
            else if (bc.TopCard.Level == "NV2" && evo.Level == "NV3")
            {
                if (!string.IsNullOrEmpty(bc.TopCard.EvolutionLine) && evo.Name.IndexOf(bc.TopCard.EvolutionLine, StringComparison.OrdinalIgnoreCase) >= 0) return true;
                if (bc.TurnsInField >= 3) return true;
                if (player.Piles.ContainsKey("Mare") && player.Piles["Mare"] >= 3) return true;
                if (player.Piles.ContainsKey("Sangue") && player.Piles["Sangue"] >= 3) return true;
            }
            else if (bc.TopCard.Level == "NV3" && evo.Level == "NVE")
            {
                if (bc.TurnsInField >= 4 || (player.Piles.ContainsKey("Mare") && player.Piles["Mare"] >= 4)) return true;
            }
            return false;
        }

        private static void RegisterSynergy(PlayerState player, Card card, MatchLog log)
        {
            string synText = card.Synergy;
            int bonus = 1;
            if (synText.Contains("+2")) bonus = 2;
            else if (synText.Contains("+3")) bonus = 3;
            else if (synText.Contains("+5")) bonus = 5;

            string targetClass = card.Class ?? "";
            if (synText.IndexOf("Oceano", StringComparison.OrdinalIgnoreCase) >= 0) targetClass = "Oceano";
            else if (synText.IndexOf("Vampiro", StringComparison.OrdinalIgnoreCase) >= 0) targetClass = "Vampiro";

            if (!player.SynergyAccumulated.ContainsKey(targetClass))
                player.SynergyAccumulated[targetClass] = 0;

            player.SynergyAccumulated[targetClass] += bonus;
            log.Add(string.Format("  [SINERGIA ATIVADA] {0}: +{1} continuo para {2} (Bonus acumulado no campo: +{3})!", card.Name, bonus, targetClass, player.SynergyAccumulated[targetClass]));
        }
    }

    public class DuelEngine
    {
        public static MatchResult RunSingleMatch(List<Card> deckA, List<Card> deckB, string nameA, string nameB, bool verbose, int seed)
        {
            var rng = new Random(seed);
            var res = new MatchResult();
            var log = new MatchLog();
            log.Verbose = verbose;

            var p1 = new PlayerState(nameA, deckA, rng);
            var p2 = new PlayerState(nameB, deckB, rng);

            for (int i = 0; i < 5 && p1.Deck.Count > 0; i++) { p1.Hand.Add(p1.Deck[0]); p1.Deck.RemoveAt(0); }
            for (int i = 0; i < 5 && p2.Deck.Count > 0; i++) { p2.Hand.Add(p2.Deck[0]); p2.Deck.RemoveAt(0); }

            log.Add(string.Format("=== INICIANDO DUELO ETHER TCG: {0} vs {1} ===", nameA, nameB));

            NeuralAI.PerformMulligan(p1, log);
            NeuralAI.PerformMulligan(p2, log);

            log.Add("\n--- Turno 0 (Preparacao Inicial) ---");
            var nv1P1 = p1.Hand.FirstOrDefault(c => c.Type == "Criatura" && c.Level == "NV1");
            if (nv1P1 != null)
            {
                p1.Slots[0] = new BoardCreature(nv1P1, 0);
                p1.Hand.Remove(nv1P1);
                log.Add(string.Format("  {0} posicionou [{1}] {2} no Slot 1 (em preparacao).", p1.Name, nv1P1.Level, nv1P1.Name));
            }
            var nv1P2 = p2.Hand.FirstOrDefault(c => c.Type == "Criatura" && c.Level == "NV1");
            if (nv1P2 != null)
            {
                p2.Slots[0] = new BoardCreature(nv1P2, 0);
                p2.Hand.Remove(nv1P2);
                log.Add(string.Format("  {0} posicionou [{1}] {2} no Slot 1 (em preparacao).", p2.Name, nv1P2.Level, nv1P2.Name));
            }

            int maxTurns = 60;
            for (int turn = 1; turn <= maxTurns; turn++)
            {
                res.TotalTurns = turn;

                NeuralAI.ExecuteTurn(p1, p2, turn, log, res);
                if (!string.IsNullOrEmpty(res.Winner)) break;

                NeuralAI.ExecuteTurn(p2, p1, turn, log, res);
                if (!string.IsNullOrEmpty(res.Winner)) break;
            }

            if (string.IsNullOrEmpty(res.Winner))
            {
                if (p1.PV > p2.PV) { res.Winner = p1.Name; res.WinReason = "Maior PV no limite de turnos"; }
                else if (p2.PV > p1.PV) { res.Winner = p2.Name; res.WinReason = "Maior PV no limite de turnos"; }
                else { res.Winner = "Empate"; res.WinReason = "PVs iguais"; }
            }

            res.CombatLog = log.Lines;
            return res;
        }
    }
}
