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

## Play with a friend
Open the deployed game with a room code, e.g. `https://pen-fight-3d.penfight67.workers.dev/?room=abc123`, and send the same link to your friend. Each of you picks a pen; best of three. Without `?room=` the story mode plays.
A reload resumes from the last completed flick. A closed tab's seat is held for about 60 seconds. There is no anti-cheat.

To test locally: `npm run build`, then `npx wrangler dev`, and open http://localhost:8787/?room=test in two windows. Multiplayer does not work with `npm run dev` or `npm run preview`.

## Jump to a scene (for recording)
Add `?at=` to the address: `title`, `corridor`, `offer`, `lesson`, `dream`, `behind`, `party`, `ask`, `caught`, `fight1` to `fight4`, `after1` to `after4`, `zoya`, `window`, `kabir`, `invite`, `teacher`, `terrace`, `eleven`, `copy`, `monday`.
`&quick` skips the match introduction. `&auto=yes` lets the game play itself. `&lang=en` or `&lang=hi` skips the language popup.

## Where things are
`src/story/script.js` every spoken line in Hindi, `src/story/script_en.js` the same lines in English, `src/story` scenes and matches, `src/core` renderer and camera, `src/chars` people, `src/pens` pens, physics and rival AI, `src/world` school, `src/ui` screens, `src/audio` sound. More in `docs/`.
The source art and Blender files (about 3 GB) are not in this repository. The game does not need them, only rebuilding the models does.

## Deploy
Cloudflare Workers (needed for multiplayer): `npx wrangler login` once, then `npm run build` and `npx wrangler deploy`. Settings are in `wrangler.jsonc`; the room server is `worker/index.js` and the online match is `src/net/online.js`.
A static host such as Vercel (`vercel.json`, output `dist`) runs the single-player story only. The browser loads about 40 MB before the title and about 80 MB over a full play.

## Credits
MakeHuman/MPFB assets (CC0), Microsoft Rocketbox motion capture (MIT), Poly Haven textures and lighting (CC0), three.js, postprocessing, n8ao, Rapier. Voices, music and crowd sounds generated with Topview.
Details and licences: [THIRD_PARTY.md](THIRD_PARTY.md).
