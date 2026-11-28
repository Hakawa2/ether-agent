<#
.SYNOPSIS
    Simulador de Duelos Inteligente do Éther TCG com Avaliador Neural / Heurístico de Estados.
    Executa testes entre 2 decks com base estrita nas regras oficiais e skills de Éther TCG.

.DESCRIPTION
    Implementa:
    - Regras oficiais (20 PV inicial, teto 40 PV, Slots 1-4 esq->dir, Mulligan, Turno 0, Sinergias contínuas, Evoluções, Pilhas).
    - Avaliador de Estado com pesos neurais (Board control, Sinergias, Evolução, Pressão de PV, Card Advantage).
    - Modos: Partida detalhada com narração turno a turno ou Simulação Monte Carlo estatística.

.EXAMPLE
    powershell -ExecutionPolicy Bypass -File playtest/simulador.ps1 -DeckA "jsons/playtest/deck_oceano.json" -DeckB "jsons/playtest/deck_vampiro.json" -TotalMatches 100
    powershell -ExecutionPolicy Bypass -File playtest/simulador.ps1 -DeckA "jsons/playtest/deck_oceano.json" -DeckB "jsons/playtest/deck_vampiro.json" -VerboseMatch
#>

param(
    [string]$DeckA = "jsons\playtest\deck_oceano.json",
    [string]$DeckB = "jsons\playtest\deck_vampiro.json",
    [int]$TotalMatches = 100,
    [switch]$VerboseMatch = $false
)

[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

$scriptDir = if ($PSScriptRoot) { $PSScriptRoot } else { "c:\Users\Hakawa\workspace\agent-ether\playtest" }
$csPath = Join-Path $scriptDir "EtherSim.cs"

if (-not ([System.Management.Automation.PSTypeName]'EtherSim.DuelEngine').Type) {
    Add-Type -Path $csPath
}

function Load-Deck($path) {
    if (-not (Test-Path $path)) {
        throw "Deck file not found: $path"
    }
    $raw = Get-Content -Raw -Encoding UTF8 $path | ConvertFrom-Json
    $list = [System.Collections.Generic.List[EtherSim.Card]]::new()
    foreach ($c in $raw) {
        $card = [EtherSim.Card]::new()
        $card.Id = if ($c.id) { "$($c.id)" } else { "" }
        $card.Number = if ($c.number) { "$($c.number)" } else { "" }
        $card.Name = if ($c.name) { "$($c.name)" } else { "Carta" }
        $card.Class = if ($c.class) { "$($c.class)" } else { "" }
        $card.Type = if ($c.type) { "$($c.type)" } else { "Criatura" }
        $card.Level = if ($c.level) { "$($c.level)" } else { "" }
        $p = 0
        if ($c.power_life -and [int]::TryParse("$($c.power_life)", [ref]$p)) { $card.PowerLife = $p }
        $card.EvolutionLine = if ($c.evolution_line) { "$($c.evolution_line)" } else { "" }
        $card.Special = if ($c.special) { "$($c.special)" } else { "" }
        $card.Effect = if ($c.effect) { "$($c.effect)" } else { "" }
        $card.Synergy = if ($c.synergy) { "$($c.synergy)" } else { "" }
        $card.Evolution = if ($c.evolution) { "$($c.evolution)" } else { "" }
        $card.Description = if ($c.description) { "$($c.description)" } else { "" }
        $list.Add($card)
    }
    return $list
}

$deckNameA = [System.IO.Path]::GetFileNameWithoutExtension($DeckA).ToUpper()
$deckNameB = [System.IO.Path]::GetFileNameWithoutExtension($DeckB).ToUpper()

Write-Host "=================================================================" -ForegroundColor Cyan
Write-Host "   ÉTHER TCG - SIMULADOR NEURAL DE DUELOS & BENCHMARK DE DECKS   " -ForegroundColor Yellow
Write-Host "=================================================================" -ForegroundColor Cyan
Write-Host " Deck A: $DeckA ($deckNameA)" -ForegroundColor White
Write-Host " Deck B: $DeckB ($deckNameB)" -ForegroundColor White
$modeStr = if ($VerboseMatch) { "Partida Narrada Detalhada" } else { "$TotalMatches partidas Monte Carlo" }
Write-Host " Modo:   $modeStr" -ForegroundColor Gray
Write-Host "=================================================================`n" -ForegroundColor Cyan

$cardsA = Load-Deck $DeckA
$cardsB = Load-Deck $DeckB

if ($VerboseMatch -or $TotalMatches -eq 1) {
    $res = [EtherSim.DuelEngine]::RunSingleMatch($cardsA, $cardsB, $deckNameA, $deckNameB, $true, (Get-Random))
    foreach ($line in $res.CombatLog) {
        if ($line.Contains("VITORIA")) {
            Write-Host $line -ForegroundColor Green
        } elseif ($line.Contains("Ataque") -or $line.Contains("Combate") -or $line.Contains("GOLPE")) {
            Write-Host $line -ForegroundColor Yellow
        } elseif ($line.Contains("EVOLUCAO") -or $line.Contains("SINERGIA")) {
            Write-Host $line -ForegroundColor Magenta
        } elseif ($line.Contains("Derrota")) {
            Write-Host $line -ForegroundColor Red
        } else {
            Write-Host $line -ForegroundColor White
        }
    }

    Write-Host "`n--------------------------------------------------" -ForegroundColor Cyan
    Write-Host " RESULTADO DO DUELO:" -ForegroundColor Yellow
    Write-Host " Vencedor:    $($res.Winner)" -ForegroundColor Green
    Write-Host " Condicao:    $($res.WinReason)" -ForegroundColor White
    Write-Host " Total Turnos: $($res.TotalTurns)" -ForegroundColor White
    Write-Host "--------------------------------------------------" -ForegroundColor Cyan
} else {
    $winsA = 0
    $winsB = 0
    $draws = 0
    $totalTurns = 0
    $mvpDamage = @{}

    for ($i = 1; $i -le $TotalMatches; $i++) {
        $p1 = if ($i % 2 -eq 1) { $cardsA } else { $cardsB }
        $p2 = if ($i % 2 -eq 1) { $cardsB } else { $cardsA }
        $name1 = if ($i % 2 -eq 1) { $deckNameA } else { $deckNameB }
        $name2 = if ($i % 2 -eq 1) { $deckNameB } else { $deckNameA }

        $res = [EtherSim.DuelEngine]::RunSingleMatch($p1, $p2, $name1, $name2, $false, $i * 7919)
        $totalTurns += $res.TotalTurns

        if ($res.Winner -eq $deckNameA) { $winsA++ }
        elseif ($res.Winner -eq $deckNameB) { $winsB++ }
        else { $draws++ }

        foreach ($entry in $res.DamageDealt.GetEnumerator()) {
            $k = "$($entry.Key)"
            if (-not [string]::IsNullOrEmpty($k)) {
                if (-not $mvpDamage.ContainsKey($k)) { $mvpDamage[$k] = 0 }
                $mvpDamage[$k] += $entry.Value
            }
        }
    }

    $winrateA = [Math]::Round(($winsA / $TotalMatches) * 100, 1)
    $winrateB = [Math]::Round(($winsB / $TotalMatches) * 100, 1)
    $avgTurns = [Math]::Round($totalTurns / $TotalMatches, 1)

    $tagA = if ($winsA -ge $winsB) { "[MELHOR DECK]" } else { "" }
    $tagB = if ($winsB -gt $winsA) { "[MELHOR DECK]" } else { "" }
    $colorA = if ($winsA -ge $winsB) { "Green" } else { "White" }
    $colorB = if ($winsB -gt $winsA) { "Green" } else { "White" }

    Write-Host "RESULTADO DA SIMULACAO ($TotalMatches PARTIDAS):" -ForegroundColor Yellow
    Write-Host "------------------------------------------------------------" -ForegroundColor Cyan
    Write-Host (' {0,-20} : {1,4} vitorias ({2,5} %) {3}' -f $deckNameA, $winsA, $winrateA, $tagA) -ForegroundColor $colorA
    Write-Host (' {0,-20} : {1,4} vitorias ({2,5} %) {3}' -f $deckNameB, $winsB, $winrateB, $tagB) -ForegroundColor $colorB
    if ($draws -gt 0) {
        Write-Host (' Empates              : {0,4} partidas' -f $draws) -ForegroundColor Gray
    }
    Write-Host "------------------------------------------------------------" -ForegroundColor Cyan
    Write-Host " Duracao Media da Partida: $avgTurns turnos" -ForegroundColor White

    Write-Host "`nTOP CARTAS MVP POR DANO TOTAL CAUSADO:" -ForegroundColor Yellow
    $sortedMvp = $mvpDamage.GetEnumerator() | Sort-Object Value -Descending | Select-Object -First 5
    foreach ($m in $sortedMvp) {
        Write-Host ('  - {0,-32} : {1,5} dano total' -f $m.Key, $m.Value) -ForegroundColor Cyan
    }
    Write-Host "=============================================================" -ForegroundColor Cyan
}
