# 2025–26 league club roster expansion — working coverage

Updated: 2026-12-24

## Scope and status

All 16 clubs in the 2025–26 Persian Gulf Pro League have season-specific roster files. The lists are working coverage, not fully audited squads. Counts include entries gathered from different source families; extra provisional entries may remain pending identity reconciliation.

## Current club coverage

| Club | ID | Roster entries | Entries with appearance data |
|---|---|---:|---:|
| Esteghlal | CL004 | 26 | 26 |
| Tractor | CL017 | 29 | 22 |
| Sepahan | CL025 | 41 | 17 |
| Gol Gohar | CL039 | 35 | 25 |
| Chadormalu | EXT002 | 27 | 26 |
| Persepolis | CL014 | 17 | 17 |
| Foolad | CL034 | 31 | 25 |
| Fajr Sepasi | CL033 | 24 | 23 |
| Kheybar | CL020 | 34 | 25 |
| Malavan | CL041 | 29 | 27 |
| Paykan | CL016 | 30 | 30 |
| Esteghlal Khuzestan | CL006 | 36 | 19 |
| Aluminium Arak | CL001 | 29 | 24 |
| Shams Azar | EXT001 | 27 | 24 |
| Zob Ahan | CL022 | 26 | 24 |
| Mes Rafsanjan | CL043 | 34 | 31 |
| **Total** | **16 clubs** | **475** | **385** |

The master player registry currently contains 453 unique player IDs. The canonical player-season file contains 385 unique records. These figures are working counts; identity reconciliation may merge duplicate spellings and add further player-club spells.

## Recent additions

Fussball Europa season pages were used to substantially expand Paykan, Fajr Sepasi, Zob Ahan, Malavan, Chadormalu, Gol Gohar, Foolad, Kheybar, Aluminium Arak, Shams Azar, Mes Rafsanjan and Esteghlal Khuzestan. These pages provide season-specific used-player lists, positions and appearance totals, with goals/assists for many entries. Where a season page covers multiple competitions (notably Sepahan and Tractor), its all-competition player totals were not substituted for league-only statistics.

Esteghlal Khuzestan now has 19 player-season records with appearance evidence. The season-specific page lists 16 players used; the club file retains extra provisional names gathered earlier, and some names overlap under different transliterations.

The source-reported used-player counts and the current file counts do not always match. Some files retain provisional names or alternate transliterations that have not yet been merged. Do not interpret the larger file counts as verified unique appearances.

## Data handling

- Squad inclusion is not itself proof of a league appearance. Appearance data is populated where a season-specific source provides it.
- Unknown starts, minutes, goals or assists remain null.
- Player IDs are reused when an identity is recognized; club-specific participation is stored as a separate player-season record.
- Ratings remain null.
- Conflicts between sources are not silently resolved. Source provenance and provisional notes are retained.
- Some source spellings are abbreviated or transliterated; Persian spellings are working normalizations and can be improved later.
- Current structural validation: player IDs unique in master registry; record IDs unique; all club player references resolve; all record source IDs resolve; all JSON files parse successfully.

## Files

- Club roster views: `data/club_squads/S1404-{club_id}.json`
- Player identity registry: `data/players.json`
- Canonical player-season data: `data/player_season_records.json`
- Source registry: `data/sources.json`

## Next steps

1. Reconcile obvious duplicate identities and cross-club transfers, especially mid-season moves.
2. Expand remaining missing player statistics for Sepahan and Tractor using league-only sources.
3. Add missing starts/minutes/assists where source tables expose them.
4. Only after broader data coverage, develop the season-aware rating model.
