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
