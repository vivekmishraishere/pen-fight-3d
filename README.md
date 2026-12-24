# Pen Fight

A cinematic pen-fight game set in a premium Indian school. Runs in Chrome, best with sound on.

## Play
```bash
npm install
npm run dev
```
Then open http://localhost:5178. For a finished build: `npm run build`, then `npm run preview` (http://localhost:5179).

| Control | What it does |
|---|---|
| Drag empty space, scroll or pinch | Look around the table, move closer or back |
| 1, 2, 3 during a match, R | Sit, Lean in, Side; reset the view |
| Press on your pen, pull back, let go | Flick. Further back is harder. Pressing off-centre adds spin |
| Click or Space | Next line |
| 1, 2, 3 or arrows + Enter | Choices and pen selection |
| Hold F | Fast-forward a cutscene |
| Esc | Pause and settings |

The language popup after Begin sets voices (Hindi or English) and subtitles (Hinglish, English or off). Both can be changed later under Esc, Settings.

A pen that falls off the desk loses the round. Best of three.

## Two-player online mode
Both players connect through the built-in WebSocket relay (`relay.js`) at path `/pf` on the same port as Vite (`configureServer` and `configurePreviewServer`), so no separate backend server is needed.

### Same computer (two browser tabs)
1. Start the dev server (`npm run dev`, port `5178`) or the built preview server (`npm run build`, then `npm run preview`, port `5179`).
2. Open `http://localhost:5178/?room=test` (or `http://localhost:5179/?room=test`) in two browser tabs.
   - Using bare `?room` generates a random room code and puts it in the address bar so you can copy and share it.

### Over the internet (Cloudflare Tunnel)
1. Install [cloudflared](https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/downloads/) if you don't have it.
2. In one terminal:
   ```bash
   npm install
   npm run build
   npm run preview
   ```
3. In a second terminal:
   ```bash
   cloudflared tunnel --url http://localhost:5179
   ```
4. Share the generated `https://<subdomain>.trycloudflare.com?room=test` link (using any room name you like) with your friend.

Once both players open the link, each picks a pen and plays best of three. Both players see themselves on the near side (the other player's data is rotated 180 degrees), and whoever flicked decides where the pens stop and who won. Rooms hold up to 2 players; if a player disconnects, the other is notified and returned to the main screen. `online.js` automatically uses `wss://` on `https://` links and `ws://` on `http://` links.

## Jump to a scene (for recording)
Add `?at=` to the address: `title`, `corridor`, `offer`, `lesson`, `dream`, `behind`, `party`, `ask`, `caught`, `fight1` to `fight4`, `after1` to `after4`, `zoya`, `window`, `kabir`, `invite`, `teacher`, `terrace`, `eleven`, `copy`, `monday`.
`&quick` skips the match introduction. `&auto=yes` lets the game play itself. `&lang=en` or `&lang=hi` skips the language popup.

## Where things are
`src/story/script.js` every spoken line in Hindi, `src/story/script_en.js` the same lines in English, `src/story` scenes and matches, `src/net/online.js` and `relay.js` two-player online mode, `src/core` renderer and camera, `src/chars` people, `src/pens` pens, physics and rival AI, `src/world` school, `src/ui` screens, `src/audio` sound. More in `docs/`.
The source art and Blender files (about 3 GB) are not in this repository. The game does not need them, only rebuilding the models does.

## Deploy
A static site: build command `npm run build`, output folder `dist`. `vercel.json` sets this up for Vercel. The browser loads about 40 MB before the title and about 80 MB over a full play, so check your host's monthly traffic limit. Note that the static deploy serves single-player only; two-player online mode requires the `/pf` WebSocket relay provided by `npm run dev` or `npm run preview`.

## Credits
MakeHuman/MPFB assets (CC0), Microsoft Rocketbox motion capture (MIT), Poly Haven textures and lighting (CC0), three.js, postprocessing, n8ao, Rapier. Voices, music and crowd sounds generated with Topview.
Details and licences: [THIRD_PARTY.md](THIRD_PARTY.md).
