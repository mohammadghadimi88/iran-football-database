# 2025–26 league club roster expansion — working coverage

Updated: 2026-12-24

## Scope and status

All 16 clubs in the 2025–26 Persian Gulf Pro League now have season-specific roster files. The lists are working coverage, not fully audited squads. Counts include entries gathered from different source families; a small number of extra entries may remain pending identity reconciliation.

## Current club coverage

| Club | ID | Roster entries | Entries with appearance data |
|---|---|---:|---:|
| Esteghlal | CL004 | 26 | 26 |
| Tractor | CL017 | 29 | 22 |
| Sepahan | CL025 | 41 | 17 |
| Gol Gohar | CL039 | 20 | 8 |
| Chadormalu | EXT002 | 27 | 26 |
| Persepolis | CL014 | 17 | 17 |
| Foolad | CL034 | 13 | 5 |
| Fajr Sepasi | CL033 | 24 | 23 |
| Kheybar | CL020 | 23 | 3 |
| Malavan | CL041 | 29 | 27 |
| Paykan | CL016 | 30 | 30 |
| Esteghlal Khuzestan | CL006 | 29 | 3 |
| Aluminium Arak | CL001 | 8 | 3 |
| Shams Azar | EXT001 | 7 | 2 |
| Zob Ahan | CL022 | 26 | 24 |
| Mes Rafsanjan | CL043 | 13 | 6 |
| **Total** | **16 clubs** | **362** | **242** |

The master player registry currently contains 350 unique player IDs. The canonical player-season file contains 242 unique records. These figures are working counts; identity reconciliation may merge duplicate spellings and add further player-club spells.

## Recent additions

Fussball Europa season pages were used to substantially expand Paykan, Fajr Sepasi, Zob Ahan, Malavan and Chadormalu. These pages state the number of players used in the league season and provide positions and player appearance totals, with goals/assists for many entries. Each page identifies one competition for the season, so the appearance counts are provisionally treated as league appearances. Starts and unavailable fields remain null.

- Paykan: season page lists 29 players used; the club file has 30 entries because a prior provisional entry was retained pending reconciliation.
- Fajr Sepasi: season page lists 23 players used; the file has 24 entries including earlier provisional names.
- Zob Ahan: season page lists 24 players used; the file has 26 entries including prior provisional names.
- Malavan: season page lists 27 players used; the file has 29 entries including earlier provisional names.
- Chadormalu: season page lists 26 players used; the file has 27 entries including an earlier provisional entry.

## Data handling

- Squad inclusion is not itself proof of a league appearance. Appearance data is populated only where a season-specific source provides it.
- Unknown starts, minutes, goals or assists remain null.
- Player IDs are reused when an identity is recognized; club-specific participation is stored as a separate player-season record.
- Ratings remain null.
- Conflicts between sources are not silently resolved. Source provenance and provisional notes are retained.
- Some source spellings are abbreviated or transliterated; Persian spellings are working normalizations and can be improved later.

## Files

- Club roster views: `data/club_squads/S1404-{club_id}.json`
- Player identity registry: `data/players.json`
- Canonical player-season data: `data/player_season_records.json`
- Source registry: `data/sources.json`

## Next steps

1. Reconcile obvious duplicate identities and cross-club transfers, especially mid-season moves.
2. Expand remaining thin rosters (Gol Gohar, Foolad, Kheybar, Aluminium, Shams Azar and Mes Rafsanjan).
3. Add missing starts/minutes/assists where source tables expose them.
4. Only after broader data coverage, develop the season-aware rating model.
