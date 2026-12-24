# 2025–26 league club roster expansion — initial coverage

Updated: 2026-12-24

## Scope and status

Initial season/club roster files now exist for all 16 clubs in the 2025–26 Persian Gulf Pro League. This is broad database coverage, **not complete squad coverage**. Some clubs still have only a partial list because the accessible season-specific sources expose only part of their squad.

## Club coverage

| Club | ID | Initial entries | Entries with league stats |
|---|---|---:|---:|
| Esteghlal | CL004 | 26 | 26 |
| Tractor | CL017 | 29 | 22 |
| Sepahan | CL025 | 41 | 17 |
| Gol Gohar | CL039 | 20 | 8 |
| Chadormalu | EXT002 | 7 | 3 |
| Persepolis | CL014 | 17 | 17 |
| Foolad | CL034 | 13 | 5 |
| Fajr Sepasi | CL033 | 5 | 3 |
| Kheybar | CL020 | 23 | 3 |
| Malavan | CL041 | 5 | 2 |
| Paykan | CL016 | 2 | 1 |
| Esteghlal Khuzestan | CL006 | 26 | 0 |
| Aluminium Arak | CL001 | 8 | 3 |
| Shams Azar | EXT001 | 7 | 2 |
| Zob Ahan | CL022 | 5 | 2 |
| Mes Rafsanjan | CL043 | 13 | 6 |
| **Total** | **16 clubs** | **247** | **120 canonical player-season records overall** |

The 247 roster entries reference 242 distinct player identities because some players have more than one club entry in the same season. The canonical player-season dataset currently contains 120 records, including player records with explicit zero appearances where a source established zero.

## Recent statistical additions

- Tractor: 22 player rows with league appearances and goals transcribed from the 2025/26 Tribuna competition statistics page.
- Sepahan: 17 player rows with appearances and goals transcribed from National-Football-Teams.
- Persepolis: 17 player rows from National-Football-Teams.
- Gol Gohar: 8 player rows from National-Football-Teams.
- Foolad: 5 player rows from National-Football-Teams.
- Kheybar, Shams Azar and Zob Ahan: selected rows with appearances, starts, minutes, goals and assists from FBref.
- Chadormalu and Fajr: selected player statistics from FBref.
- Other roster entries remain unconfirmed for league appearances until a competition-specific source is found.

## Important data-quality decisions

- A player appearing in a season squad list is not automatically treated as having made a league appearance.
- Appearances, starts, minutes, goals and assists are populated only when the source explicitly exposes the value. Unknown values remain null.
- Player IDs are shared across club files when the same identity is recognized; club-specific participation is stored in separate player-season records.
- Ratings remain null.
- Some roster previews are partial. Low counts for Paykan, Malavan, Fajr and others mean **not yet researched**, not that those clubs used only those players.
- An unfiltered FotMob team overview was found for Shams Azar and Paykan, but it may reflect the current 2026–27 squad. It was explicitly excluded from the 2025–26 season assignment.
- Shams Azar was corrected to use season-specific roster evidence plus FBref competition statistics.

## Club squad files

Each club has a file under `data/club_squads/` named `S1404-{club_id}.json`. The file is a convenient roster view. Canonical performance records are stored in `data/player_season_records.json`.

## Main source families

- National-Football-Teams: season-specific player appearance and goal lists for Gol Gohar, Persepolis, Foolad, Chadormalu, Kheybar, Paykan, Aluminium Arak, Mes Rafsanjan and Sepahan.
- FBref: season-specific roster and/or competition statistics for Persepolis, Fajr Sepasi, Chadormalu, Kheybar, Shams Azar, Zob Ahan, Malavan, Paykan and others.
- Tribuna: season-specific squad lists and competition player statistics for Tractor, plus squad lists for Gol Gohar, Foolad, Kheybar, Malavan, Aluminium Arak, Shams Azar, Mes Rafsanjan, Zob Ahan and Esteghlal Khuzestan.
- Other season-specific roster references are listed in `data/sources.json`.

## Next work

1. Expand the thin rosters (especially Paykan, Malavan, Fajr, Chadormalu and Esteghlal Khuzestan).
2. Populate starts, minutes and assists for players currently carrying only appearances/goals.
3. Review cross-club transfers and create separate player-season records for each confirmed club spell.
4. Only after roster and statistics coverage improves, design the season-aware rating model.
