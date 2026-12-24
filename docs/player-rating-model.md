# Player rating model — prototype 1

## Purpose

This is a temporary gameplay-strength estimate, not an official player rating and not a claim about a player's intrinsic ability. It exists so the draft and league simulator can run while current-season statistics are incomplete.

## Current input

The game loads `data/player_season_records.json` and looks for each drafted player's record in season `S1404` (2025–26). It uses:

- appearances
- starts
- minutes
- goals
- assists
- position (from the current roster, with the previous-season position as fallback)

Only players with a matching previous-season record and non-zero minutes receive an estimated rating. Everyone else receives a neutral gameplay fallback of 56 and is explicitly labelled as having insufficient data.

## Prototype formula

For a player with previous-season minutes:

```
base = 52
     + min(12, minutes / 1800 * 12)
     + min(4, starts / appearances * 4)

contribution =
  FW: (goals + assists) * 90 / minutes * 5.5
  MF: (goals + assists) * 90 / minutes * 4.0
  DF: (goals + assists) * 90 / minutes * 2.0
  GK: 0

rating = round(clamp(base + min(10, contribution), 50, 82))
```

If no previous-season record or no minutes are available, the game uses 56 as a neutral fallback. That fallback is not a measured rating.

## Known limitations

1. The model uses last season's limited statistics as a proxy for current gameplay strength.
2. It does not have tackles, interceptions, duels, key passes, chances created, shots, expected goals, goalkeeper saves, goals prevented, or detailed passing data.
3. Goalkeepers are especially weakly evaluated because the available model has no goalkeeper-specific performance statistics.
4. Goals and assists alone cannot fairly compare players across all roles.
5. The 56 fallback means many players currently share the same gameplay strength. This is intentional rather than fabricated precision.
6. A roster entry does not prove that the player appeared in the league.

## Next upgrades

- Collect current-season minutes and appearances first.
- Add position-specific performance data where sources support it.
- Normalize statistics per 90 minutes and against players in comparable positions.
- Add a confidence/sample-size indicator and avoid overrating players with very few minutes.
- Keep the formula versioned so older simulations can be reproduced.

## Current coverage snapshot

At the time this prototype was added, the S1405 roster contained 273 player entries (265 unique player IDs). A check against S1404 records found 43 current-roster players with usable previous-season minutes. This count can change as identities and statistics are updated.
