# Iran Football Database

A source-grounded historical database for Iranian top-flight football, designed to power a future football lineup/quiz game.

## Project principles

- Historical facts must be traceable to sources.
- Never invent player names, statistics, appearances, positions, or ratings.
- Keep unknown values as `null`; distinguish missing, disputed, estimated, and verified data.
- Player identity is global; club-season participation is stored separately.
- A player's rating, when defensible, represents that player's performance in the specific season and should account for position.
- Existing club IDs `CL001`–`CL050` are stable and must not be reassigned.
- Logos and visual assets are out of scope for the initial data phase.

## Coverage

Target seasons: 1991–92 through 2026–27 (Persian seasons 1370–71 through 1405–06), subject to historical competition verification. The competition's actual name and format must be recorded per season; do not assume every season was the modern Persian Gulf Pro League.

## Data workflow

1. Establish the competition and participating clubs for one season.
2. Verify the season table and club identities against reliable sources.
3. Collect player-season records from traceable sources.
4. Normalize names, identities, positions, and statistics.
5. Record conflicts rather than silently resolving them.
6. Run validation and publish only reviewed data.

## Repository layout

- `data/clubs.json`: stable club registry.
- `data/seasons.json`: season registry.
- `data/club_seasons.json`: participating clubs and season-level league records.
- `data/players.json`: global player identities.
- `data/club_squads/`: season-by-season roster views for each club; squad inclusion is not proof of a league appearance.
- `data/player_season_records.json`: canonical player appearances/participation and statistics by club and season.
- `data/sources.json`: source registry.
- `schemas/`: JSON schemas and data contracts.
- `research/`: season-by-season research notes and unresolved questions.
- `scripts/`: validation and build utilities.

## Status

The repository is initialized. The club list is a user-provided starting registry, not a verified list of every historical top-flight club. For season 1404–05 (2025–26), roster files exist for all 16 participating clubs. Current working coverage is 477 club-roster entries, 454 master player identities and 393 player-season records. These are not fully audited squads; source conflicts and identity reconciliation remain ongoing. Player-season statistics are recorded only where a source exposes them, and ratings remain null.

## License

To be decided before public redistribution of collected data. Source facts, compilations, and third-party content may have different rights.


Latest 2025–26 working coverage: 476 club-roster entries, 453 master player identities, 392 player-season records and 89 registered sources. See `research/S1404-05/remaining-clubs-initial-rosters.md` for club-level counts and validation.

## Play the game

A first playable Persian web-game prototype is available from the repository root:

- Open `index.html` through GitHub Pages.
- Choose your club.
- The game randomly draws another available club-season from the database.
- Draft an 11-player lineup from that historical roster in a fixed 4-3-3 formation. Players can only fill their primary or recorded secondary position, and each player can be selected once.
- The current data coverage makes 2025–26 the only playable season for now. More club-season files automatically expand the draw pool when added.

This first version deliberately stops at lineup creation. Match simulation, ratings, league progression and multiplayer are not enabled until their rules and data are ready. The interface is mobile-responsive and uses the existing JSON database directly; no paid backend is required. Future club logos can be added without changing player IDs or the game data model.

Game implementation notes: [game/README.md](game/README.md).
