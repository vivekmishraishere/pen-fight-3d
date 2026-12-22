// Lists every recorded line in both languages: node tools/voice_lines.mjs [--json]
import { L } from '../src/story/script.js'; import { EN } from '../src/story/script_en.js'; import { voiceKey } from '../src/audio/key.js';
const out = Object.entries(L).flatMap(([id, [who, caption, text]]) => { const x = EN[id], [c, t] = Array.isArray(x) ? x : [x, x]; return [{ id, lang: 'hi', key: voiceKey(who, text), who, text, caption }, { id, lang: 'en', key: voiceKey(who, t), who, text: t, caption: c }]; });
if (process.argv[2] === '--json') console.log(JSON.stringify(out)); else out.forEach(o => console.log(o.id, o.lang, o.key, o.caption));
