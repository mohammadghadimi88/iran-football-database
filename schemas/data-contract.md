# Data contract (initial)

## IDs

- Clubs: stable IDs `CL001`–`CL050`; new historical clubs use a separate `EXT###` namespace until reviewed.
- Seasons: `S1370` through `S1405`.
- Players: stable `P########` IDs; never use a player's name as their permanent key.
- Player-season participation: unique record ID; one player may have multiple club records in one season.

## Record status

Use explicit statuses such as `pending`, `partially_verified`, `verified`, `disputed`, and `unverified`. A status must describe evidence quality, not how complete a row looks.

## Null handling

Unknown or unsupported values must be JSON `null`, not guessed values, zeroes, or empty strings. Zero is valid only when a source establishes an actual zero.

## Player identity

Store Persian and Latin name forms separately. Preserve source spellings as aliases. Do not merge two people solely because their names match; do not split one person solely because transliteration differs. Identity merges require evidence.

## Positions

Store a primary position and zero or more secondary positions using a controlled vocabulary. Preserve the source's original wording in evidence notes where useful.

## Ratings

Ratings are optional. If used, store:
- numeric rating (1–100) or null;
- rating status (`evidence_based`, `estimated`, `not_rated`);
- method/version;
- position context;
- season-specific evidence references.

Estimated ratings must never be presented as verified facts.


## Club-season squad files

- Store a season-and-club roster view at `data/club_squads/S{season}-{club_id}.json`.
- `player_count` is the number of entries in the file, not a claim that every listed player made a league appearance.
- Use `roster_status` values such as `initial_compiled`, `initial_compiled_partial`, and `initial_compiled_partially_verified` to describe coverage.
- Each player entry references the canonical `player_id` in `data/players.json`; reuse the same ID for the same person across clubs and seasons.
- Store competition-specific appearances, starts, minutes, goals and assists only when a source establishes them. Unknown values are `null`.
- `source_ids` must resolve to `data/sources.json`. Squad registration alone does not establish a league appearance.
- Ratings remain `null` until a documented, season-specific rating method is adopted.
