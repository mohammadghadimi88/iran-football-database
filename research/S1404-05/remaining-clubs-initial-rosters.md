# 2025–26 league club roster expansion — working coverage

Updated: 2026-12-24

## Scope and status

All 16 clubs in the 2025–26 Persian Gulf Pro League have season-specific roster files. The lists are working coverage, not fully audited squads. Counts include entries gathered from different source families; extra provisional entries may remain pending identity reconciliation.

## Current club coverage

| Club | ID | Roster entries | Entries with appearance data |
|---|---|---:|---:|
| Esteghlal | CL004 | 26 | 26 |
| Tractor | CL017 | 29 | 22 |
| Sepahan | CL025 | 42 | 23 |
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
| **Total** | **16 clubs** | **476** | **391** |

The master player registry currently contains 453 unique player IDs. The canonical player-season file contains 391 unique records. These figures are working counts; identity reconciliation may merge duplicate spellings and add further player-club spells.

## Latest verified additions and corrections

FBref league-only player summaries were used to extend or correct the following season records:

- Sepahan: Hossein Hosseini (15 apps, 15 starts, 1,350 min); Mohammad Reza Akhbari (7, 7, 630); Arash Rezavand (18, 12, 1,065); Ricardo Alves (16, 16, 1,417); Majid Aliyari (13, 5, 619); plus earlier updates for Omid Noorafkan, Amin Hazbavi, Mohammadmehdi Lotfi, Mohammad Askari and Kaveh Rezaei.
- Tractor: Amirhossein Hosseinzadeh (22 apps, 22 starts, 1,975 min, 10 goals, 4 assists) and Danial Esmaeilifar (22, 21, 1,896, 2 goals, 3 assists).
- Cross-club spells: Ali Khodadadi is recorded separately for Chadormalu (15 apps, 778 min) and Sepahan (3 apps, 151 min); Javad Aghaeipour for Sepahan (8 apps, 131 min) and Aluminium Arak (5 apps, 424 min); Ali Aarabi/Aliasghar Aarabi for Sepahan (2 apps, 78 min) and Paykan (6 apps, 482 min). These spell splits reuse one player ID per person.

Fussball Europa's Sepahan season page says 30 players were used and 3 competitions were played. Its player appearances/goals/assists are across all official competitions; they are used only for roster/position/transfer context, not copied into league-only fields.

## Data handling

- Squad inclusion is not itself proof of a league appearance. Appearance data is populated where a season-specific source provides it.
- Unknown starts, minutes, goals or assists remain null.
- Player IDs are reused when an identity is recognized; club-specific participation is stored as a separate player-season record.
- Ratings remain null.
- Conflicts between sources are not silently resolved. Source provenance and provisional notes are retained.
- Some source spellings are abbreviated or transliterated; Persian spellings are working normalizations and can be improved later.
- Current structural validation: 453 unique player IDs; 391 unique player-season records; all 476 club roster references resolve; all record and roster source IDs resolve; no duplicate player IDs within a club file; all 16 JSON squad files parse; all 391 entries with league appearance data have canonical records with matching apps/goals/assists.

## Files

- Club roster views: `data/club_squads/S1404-{club_id}.json`
- Player identity registry: `data/players.json`
- Canonical player-season data: `data/player_season_records.json`
- Source registry: `data/sources.json`

## Next steps

1. Continue extracting league-only starts/minutes/assists for Tractor and Sepahan.
2. Expand remaining thin roster files where reliable season sources are available.
3. Reconcile cross-club identities and mid-season transfers across all clubs.
4. Only after broader data coverage, develop the season-aware rating model.
