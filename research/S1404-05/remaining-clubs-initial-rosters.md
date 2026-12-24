# 2025–26 league club roster expansion — working coverage

Updated: 2026-12-24 (continued FBref enrichment and validation pass)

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
| Esteghlal Khuzestan | CL006 | 36 | 20 |
| Aluminium Arak | CL001 | 29 | 24 |
| Shams Azar | EXT001 | 27 | 24 |
| Zob Ahan | CL022 | 26 | 24 |
| Mes Rafsanjan | CL043 | 35 | 33 |
| **Total** | **16 clubs** | **477** | **393** |

The master player registry currently contains 454 unique player IDs. The canonical player-season file contains 393 unique records. These figures are working counts; identity reconciliation may merge duplicate spellings and add further player-club spells.

## Latest FBref league-only updates

- Tractor: 18 player records refreshed from the FBref Persian Gulf Pro League tables, including appearances, starts and minutes. For visible standard-stat rows, goals and assists were also recorded. Examples: Amirhossein Hosseinzadeh (22 apps, 22 starts, 1,975 min, 10 goals, 4 assists); Domagoj Drožđek (20, 16, 1,457, 6, 1); Mehdi Torabi (18, 16, 1,197, 0, 4); Tibor Halilović (21, 15, 1,466, 0, 2).
- Sepahan: further league-only playing time added for Mohammad Daneshgar (21 apps, 21 starts, 1,844 min), Ehsan Hajsafi (21, 21, 1,822), Aria Yousefi (20, 20, 1,791), Vakhdat Khanonov (4, 3, 214), and Amin Hazbavi (17, 13, 1,183, 2 goals, 0 assists).
- Sepahan player data was also improved for Hossein Hosseini, Mohammad Reza Akhbari, Arash Rezavand, Ricardo Alves, Majid Aliyari, Omid Noorafkan, Mohammadmehdi Lotfi, Mohammad Askari and Kaveh Rezaei.
- Cross-club spells: Ali Khodadadi is recorded separately for Chadormalu (15 apps, 778 min) and Sepahan (3 apps, 151 min); Javad Aghaeipour for Sepahan (8 apps, 131 min) and Aluminium Arak (5 apps, 424 min); Ali Aarabi/Aliasghar Aarabi for Sepahan (2 apps, 78 min) and Paykan (6 apps, 482 min). Each person reuses one player ID across the two club records.

## Latest enrichment pass

- Added league-only FBref playing-time and standard-stat values for Ali Alipour (22 apps, 22 starts, 1,942 minutes, 6 goals, 6 assists), Payam Niazmand (21 apps, 21 starts, 1,890 minutes, 0 goals, 0 assists), and Hossein Kanaanizadegan (18 apps, 17 starts, 1,482 minutes, 1 goal; assists remain unknown).
- Source: [FBref Persepolis 2025-26 Persian Gulf Pro League stats](https://fbref.com/en/squads/95f42e44/2025-2026/c64/Persepolis-Stats-Persian-Gulf-Pro-League).
- Roster coverage is still partial: FBref's team page reports 29 players used, while this working file contains 17. Further expansion is queued without blocking other clubs.

## Additional FBref enrichment

- Esteghlal Khuzestan: added league-only playing-time rows for Mohammad Javad Kia, Omid Afshin, Mohammadreza Mehdizadeh, Mohammadmahdi Ahmadi, Ghasem Latifi and Sajjad Danaye Baghaki.
- Mes Rafsanjan: added Mehdi Sharifi's separate Mes Rafsanjan spell (11 apps, 9 starts, 743 minutes, 2 goals, 0 assists). His 2025-26 Fajr Sepasi spell remains a separate club record.
- Sources: [FBref Esteghlal Khuzestan](https://fbref.com/en/squads/dbad5f2c/2025-2026/Esteghlal-Khuzestan-Stats) and [FBref Mehdi Sharifi](https://fbref.com/en/players/29658655/Mehdi-Sharifi).

## Latest additions

- Mes Rafsanjan roster expanded with Ahmadreza Zendehrouh (21 apps, 21 starts, 1,710 minutes, 0 goals, 2 assists) and Milad Fakhreddini (21 apps, 19 starts, 1,622 minutes, 0 goals, 2 assists), using FBref league-only rows.
- Canonical records, player registry and source registry were updated together. Mehdi Sharifi's Mes Rafsanjan spell remains separate from his Fajr Sepasi spell.

## Zob Ahan goalkeeper update

- FBref league-only goalkeeping data updated Davoud Noushi Soufiani to 11 appearances, 11 starts and 964 minutes, and Parsa Jafari to 11 appearances, 10 starts and 922 minutes.
- Parsa Jafari's earlier appearance count from the roster-source compilation differed; the FBref league table is used for the league record and the discrepancy is noted in the player record.
- Source: [FBref Zob Ahan 2025-26](https://fbref.com/en/squads/f8106fc0/2025-2026/Zob-Ahan-Stats).

## Competition separation and uncertainty

Fussball Europa's Sepahan season page says 30 players were used and 3 competitions were played. Its player appearances/goals/assists are across all official competitions; they are used only for roster/position/transfer context, not copied into league-only fields.

FBref's Tractor page reports a league team record of 9-10-3 and 27-12 goals, which differs from the PersianLeague table used in the repository. This discrepancy remains documented rather than silently reconciled. The same caution applies to other provider-level conflicts.

## Data handling

- Squad inclusion is not itself proof of a league appearance. Appearance data is populated where a season-specific source provides it.
- Unknown starts, minutes, goals or assists remain null.
- Player IDs are reused when an identity is recognized; club-specific participation is stored as a separate player-season record.
- Ratings remain null.
- Conflicts between sources are not silently resolved. Source provenance and provisional notes are retained.
- Some source spellings are abbreviated or transliterated; Persian spellings are working normalizations and can be improved later.
- Current structural validation: 453 unique player IDs; 89 unique sources; 392 unique player-season records; all 477 club roster references resolve; all record and roster source IDs resolve; no duplicate player IDs within a club file; all 16 JSON squad files parse; all 393 entries with league appearance data have canonical records with matching apps/goals/assists.

## Files

- Club roster views: `data/club_squads/S1404-{club_id}.json`
- Player identity registry: `data/players.json`
- Canonical player-season data: `data/player_season_records.json`
- Source registry: `data/sources.json`

## Next steps

1. Continue extracting league-only stats for the remaining players in Sepahan and Tractor.
2. Expand remaining thin roster files where reliable season sources are available.
3. Reconcile cross-club identities and mid-season transfers across all clubs.
4. Only after broader data coverage, develop the season-aware rating model.
