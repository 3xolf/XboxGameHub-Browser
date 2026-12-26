# Xbox Arcade — GitHub-ready build

A standalone full-screen arcade library designed for Microsoft Edge on Xbox Series S. This is a static website (HTML/CSS/JavaScript), not a Google Sites embed.

## Included
- Matrix-inspired green-code intro with tunnel effect, glowing title, skip, keyboard start, and Xbox controller start.
- Animated dark/green arcade library with four requested games only.
- In-player game view with library return, reload, controls reference, FNAF collection selector, and fullscreen toggle.
- Original synthesized ambient background music with an on/off toggle.
- Xbox Gamepad API detection and basic controller navigation for the Arcade interface.
- Keyboard/mouse remain available.

## Games in this build
1. **HD FNAF Collection** — `genizy/fnaf`, with FNAF 1–4, FNAF World, Sister Location, Pizzeria Simulator, and UCN.
2. **Baldi's Basics Online** — The_Real_MDE's exact itch.io version. It is a compiled Unity WebGL build.
3. **Eggy Car** — Beedo Games' official web destination.
4. **Shell Shockers** — official Blue Wizard Digital game.

Games are loaded from their respective publisher/community-hosted websites. They are not copied into this ZIP. Third-party hosts may disallow iframe embedding, change their URLs, or restrict browser features. If a host refuses embedding, the player cannot override that policy; no game is silently substituted or opened in a new tab.

## Controller status — read before testing
The Xbox controller is detected by the Arcade and can navigate the Arcade interface. The per-game layouts in the controls screen are the requested target mappings / game reference, **not a claim that the parent website can inject those buttons into each remote game**.

A browser page cannot dispatch keyboard/mouse events into a cross-origin iframe. The old placeholder adapters were not actually installed inside the games and have been removed from the active input path. Specifically:
- FNAF: B=Lights, X=Doors, Y=Cameras are retained as requested targets, but this remote Clickteam build has not been patched to receive them.
- Baldi: D-pad left/right and X are retained as requested targets. The selected game is a compiled Unity web build; proper remapping needs its Unity project or an existing gamepad input path.
- Eggy Car: RT/LT are retained as requested targets; its official page's keyboard controls remain available. No verified gamepad bridge is included.
- Shell Shockers: its own published gamepad support is relied upon. Use its in-game help/settings for the current layout; exact assignments are not hard-coded by this launcher.

This is deliberate: the ZIP does not pretend that cross-origin `postMessage` magically controls games that do not contain a matching receiver.

## Upload to GitHub Pages
1. Extract this ZIP on your device.
2. Create a GitHub repository (Public is simplest for Pages).
3. Upload **the contents of the extracted folder** so `index.html` is at the repository root. Do not upload the ZIP as the only repository file.
4. In the repository, open **Settings → Pages**.
5. Under Build and deployment, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
6. Wait for GitHub Pages to publish. Open the generated HTTPS URL in Edge on the Xbox.

If you send me the GitHub Pages URL after publishing, I can help inspect it and troubleshoot the live site. You do not need to give me your GitHub password or access token.

## Local test
Serve this folder over HTTP (not `file://`). For example, from this directory run `python -m http.server 8000`, then open `http://localhost:8000`.

## Project files
- `index.html` — all layout and styles
- `src/app.js` — game library and player
- `src/input.js` — controller detection and launcher navigation
- `src/intro.js` — animated intro
- `src/music.js` — generated ambient loop

Xbox Arcade is an independent fan-made launcher and is not affiliated with Microsoft or the game creators. All game trademarks and content belong to their respective owners.
