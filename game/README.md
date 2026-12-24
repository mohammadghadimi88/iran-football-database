# Yazdah — game core

## Current prototype

The playable front-end lives in the repository root:

- `index.html`: screen structure and accessible controls.
- `styles.css`: responsive visual layer.
- `app.js`: data loading, random draw, draft rules and local history.

## MVP rules

1. Player chooses a club from clubs with a loaded season roster.
2. The game randomly draws a different club-season record.
3. The drawn club's historical roster becomes the draft pool.
4. The player fills an 11-player starting lineup in a fixed 4-3-3:
   - 1 GK
   - 4 DF
   - 3 MF
   - 3 FW
5. A player can be selected once. Primary and recorded secondary positions are accepted.
6. The player can switch the active empty slot by tapping it.
7. Completing all 11 positions ends the round. The recent completed lineups are stored locally in the browser.

## Data behavior

- The game reads `data/clubs.json`, `data/seasons.json`, `data/club_seasons.json` and the matching `data/club_squads/{season_id}-{club_id}.json` files.
- It does not contain a second hard-coded roster.
- Only confirmed club-season rows with a readable roster file enter the random draw.
- Missing stats remain missing; the interface does not invent player ratings.
- Adding more season roster files expands the draw pool without changing the game engine.
- Club logos are not required. The crest placeholder can later be replaced by an optional club logo asset.

## Deliberate non-goals for this first build

No match result, player rating, season simulation, championship table, account, online multiplayer or server-side leaderboard is generated yet. A rating and match engine would otherwise introduce arbitrary outcomes while the season-specific rating method is still undefined.

## GitHub Pages

Publish from the `main` branch and repository root in GitHub Settings → Pages. The app is static and needs no server or paid hosting. During local testing, serve the repository through a local HTTP server; browsers may block `fetch()` when opening `index.html` directly as a `file://` URL.


## Updated MVP interaction rules

- A lineup always has 11 unique players in a 4-3-3: 1 GK, 4 DF, 3 MF, 3 FW.
- A player is eligible only for their recorded primary or secondary position group.
- Tapping an occupied pitch slot selects that slot for replacement; the current player remains available as the slot occupant until replaced.
- “Undo one pick” removes the most recently added player and reopens that position.
- The user may inspect all players, but ineligible players cannot be placed in the active position.
- Completing all 11 positions ends the round and saves the lineup locally.


## Result card and sharing

- Completed lineups are shown in formation order (GK, defenders, midfielders, forwards), not selection order.
- The result card identifies the user's selected club, drawn club and season, and local completion date/time.
- The share action uses the device share sheet when available, with clipboard fallback.
- Recent lineups are retained locally in the browser; this is not a cloud account or public leaderboard.
- Tapping any occupied pitch position selects it for replacement.
