# Esteghlal — player research, season 1404–05 (2025–26)

## Scope and inclusion rule
This first roster batch contains players for whom a season-specific source reports at least one Persian Gulf Pro League appearance for Esteghlal. It is not claimed to be the club's complete registered squad. Players registered but not appearing in the league are not yet added.

## Current batch
21 players with reported league appearances are entered in:
- `data/players.json`
- `data/player_season_records.json`

Player-level appearances, starts, minutes, goals, assists and source-listed broad positions are transcribed from FBref's 2025–26 Persian Gulf Pro League statistics page. Persian spellings are normalized transliterations and remain partially verified pending Persian-language club/Federation corroboration. Ratings remain null.

## Sources
1. FBref — https://fbref.com/en/squads/fe550dbf/2025-2026/c64/Esteghlal-Stats-Persian-Gulf-Pro-League
   - Player-specific league appearances, starts, minutes, goals, assists and positions.
2. All Football / Dongqiudi — https://m.dongqiudi.com/en/squad/50000973-25173
   - States that 28 players appeared in 22 league matches; public preview exposes only part of the player table.
3. AFC — https://assets.the-afc.com/2025-26_ACL_Two/Squad_Lists/ACL-Two-Group-Stage-2025-26-Preliminary-Squad-Lists---As-of-11-Sep-2025.pdf
   - Official cross-check for player identity and registered position for AFC competition; not treated as the league roster.
4. National-Football-Teams.com — https://www.national-football-teams.com/app.php/club/1230/2025/Esteghlal_Tehran.html
   - Independent cross-check for player identities, positions and season appearances.

## Discrepancy requiring resolution
Team-level totals are inconsistent:
- PersianLeague / All Football report 11 wins, 8 draws, 3 losses and 29–16 goals (41 points).
- FBref reports 10 wins, 9 draws, 3 losses and 27–17 goals (39 points).

Do not silently merge these totals. The previous league table is retained provisionally on the PersianLeague basis; a match-by-match reconciliation is required before marking Esteghlal's team statistics fully verified.

## Next tasks
- Continue reconciliation from the current 26-player appearance list; the earlier 21-player batch was incomplete.
- Compare player appearances against official match sheets and independent player-level sources.
- Verify Persian-script names.
- Add position detail and registered-but-no-appearance players only with season-specific evidence.
- Do not assign player ratings until a defensible position-aware method is established.


## Audit update — additional players found (24 December 2026)

A comparison of the existing 21-player database batch against FBref player-specific season profiles and the competition-split squad statistics identifies five additional Esteghlal players with reported Persian Gulf Pro League appearances:

| Player | Apps | Starts | Minutes | Goals | Assists |
|---|---:|---:|---:|---:|---:|
| Armin Sohrabian | 5 | 4 | 348 | 0 | 0 |
| Mohammadreza Azadi | 15 | 4 | 443 | 0 | 0 |
| Duckens Nazon | 10 | 4 | 429 | 1 | 1 |
| Aref Aghasi | 5 | 4 | 327 | 0 | 0 |
| Ramin Rezaeian (Esteghlal spell only) | 7 | 4 | 401 | 1 | 1 |

Each has a dedicated FBref player-profile source record in `data/sources.json`. Ramin Rezaeian's 2025-26 season also includes a separate Foolad spell; only his Esteghlal spell is recorded in this CL004 record.

The five player records are marked `partially_verified`, not fully verified. Their Persian spellings still need primary Persian-language corroboration, and player-level figures should be checked against match reports where possible.

## Reconciliation status

- Database roster now contains 26 players with reported league appearances (21 previous + 5 newly identified).
- FBref's season roster/statistics output shows 26 players with positive league appearances and additional players with zero appearances.
- All Football states 28 players appeared in the league. The public page preview is incomplete, and its two-player difference from FBref has not been resolved.
- Abolfazl Zoleikhaei is a concrete discrepancy: All Football's visible preview lists one appearance, while FBref's 2025-26 roster/profile output shows zero; FootyStats reports one appearance. He is therefore not added as an appearance record pending match-level verification.
- The club-level record discrepancy (FBref 10W-9D-3L, 27-17 vs All Football/PersianLeague 11W-8D-3L, 29-16) remains unresolved.

## Next verification tasks

1. Reconcile all 22 Esteghlal league fixtures against match sheets and player appearances.
2. Resolve the 28 (All Football) versus 26 (FBref) player count, starting with Zoleikhaei and any other players shown in the full All Football line-up data.
3. Verify Persian spellings from club, league, federation, or reputable Persian-language reporting.
4. Do not mark the club roster complete or team totals verified until these checks are finished.
