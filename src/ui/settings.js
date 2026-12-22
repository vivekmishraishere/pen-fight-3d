import { emit } from './dom.js';
const KEY = 'penfight.settings', store = (() => { try { return window.localStorage; } catch { return null; } })();
const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
/** voice is the spoken language, voiceVol its loudness. subs is the subtitle language. */
export const DEFAULTS = { voice: 'hi', subs: 'hi', master: .8, music: .7, sfx: .9, voiceVol: .9, ambience: .7, crowd: .7, cameraShake: .7, grain: .25, captionSpeed: 'normal', autoAdvance: false, browserVoice: false, quality: 'high', reducedMotion: !!mq?.matches };
const ONE_OF = { voice: ['hi', 'en'], subs: ['hi', 'en', 'off'], captionSpeed: ['slow', 'normal', 'fast'], quality: ['low', 'medium', 'high'] };
const ok = (k, v) => typeof v === typeof DEFAULTS[k] && (!ONE_OF[k] || ONE_OF[k].includes(v));
let saved = {}; try { saved = JSON.parse(store?.getItem(KEY) || '{}') || {}; } catch {}
if (typeof saved.voice === 'number') { saved.voiceVol ??= saved.voice; delete saved.voice; } // older saves used voice for the volume
export const settings = { ...DEFAULTS };
for (const k in DEFAULTS) if (ok(k, saved[k])) settings[k] = saved[k];
/** True once the player has picked a language. */
export const chosen = () => ok('voice', saved.voice);
/** Reduced motion follows the system until the player sets it by hand. */
mq?.addEventListener?.('change', e => { if (!('reducedMotion' in saved)) set('reducedMotion', e.matches, false); });
export function set(key, value, persist = true) {
  if (!(key in DEFAULTS) || !ok(key, value)) return;
  if (persist && saved[key] !== value) { saved[key] = value; try { store?.setItem(KEY, JSON.stringify(saved)); } catch {} }
  if (settings[key] === value) return; settings[key] = value;
  emit('ui:settings', { key, value, all: { ...settings } });
}
