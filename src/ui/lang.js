// Fixed interface text. English is the key; Hinglish is looked up. Anything not listed (names, story text) passes through unchanged.
const HI = {
  // title, loading
  'The last pen on the desk wins.': 'Desk pe jo pen bacha, wahi jeeta.', 'Begin': 'Shuru karein', 'Sharpening pencils': 'Pencil chhil rahe hain', 'Opening the school gates': 'School ka gate khul raha hai', 'Taking attendance': 'Attendance lag rahi hai', 'Ready': 'Taiyaar',
  // customiser
  'Walk in': 'Andar chalo', 'Aravalli International School, Grade 12': 'Aravalli International School, Class 12', 'Write your name': 'Apna naam likho', 'Name': 'Naam', 'Face': 'Chehra', 'Hair': 'Baal', 'Colour': 'Rang', 'Glasses': 'Chashma', 'Skin': 'Rangat',
  'Square': 'Chaukor', 'Round': 'Gol', 'Long': 'Lamba', 'Sharp': 'Teekha', 'Messy fringe': 'Bikhre baal', 'Slick back': 'Peeche set', 'Side part': 'Side ki maang', 'Curtains': 'Beech ki maang', 'No glasses': 'Bina chashme', 'Clear lenses': 'Saaf glass', 'Shirt and tie': 'Shirt aur tie',
  // pens
  'Take this pen': 'Yeh pen lo', 'Weight': 'Wazan', 'Power': 'Taakat', 'Grip': 'Pakad', 'Not yours yet. Win more fights to earn it.': 'Abhi tumhara nahi. Aur jeeto, tab milega.',
  // fight
  'You': 'Aap', 'your flick': 'aapki baari', 'to flick': 'inki baari', 'crowd': 'public', 'soft': 'halka', 'firm': 'theek', 'hard': 'zor se',
  'Sit': 'Baitho', 'Lean in': 'Jhuko', 'Side': 'Side se', 'Reset': 'Wapas',
  'Sit: the whole desk in view': 'Baitho: poora desk dikhega', 'Lean in: eye level with the desk': 'Jhuko: aankh table ke level pe', 'Side: look along the desk': 'Side se: desk ke kinaare se dekho', 'View reset': 'View wapas set',
  'Drag empty space to look around. Scroll to move closer.': 'Khaali jagah drag karke ghumo. Scroll karke paas jao.', 'Drag empty space to look around. Pinch to move closer.': 'Khaali jagah drag karke ghumo. Do ungliyon se paas jao.',
  // result
  'Won': 'Jeet gaye', 'Lost': 'Haar gaye', 'Continue': 'Aage chalo', 'Rounds': 'Round', 'Clean hits': 'Seedhe hit', 'Hardest flick': 'Sabse zor ka flick', 'Longest shot': 'Sabse lamba shot', 'Hardest hit': 'Sabse zor ka hit', 'Rematch': 'Dobara', 'Play again': 'Dobara', 'Change pen': 'Pen badlo', 'Next rival': 'Agla rival', 'Leave': 'Bas', 'Title screen': 'Title pe jao',
  // pause, settings
  'Paused': 'Thoda break', 'Resume': 'Wapas chalo', 'Leave to title': 'Title pe jao', 'Done': 'Ho gaya', 'Overall': 'Poori awaaz', 'Voices': 'Awaazein', 'Crowd': 'Public', 'Background noise': 'Peeche ka shor', 'Camera shake': 'Camera hilna', 'Voice language': 'Awaaz ki bhasha', 'Subtitle speed': 'Subtitle speed', 'Slow': 'Dheere', 'Fast': 'Tez', 'Auto-advance': 'Khud aage badhe', 'Reduce motion': 'Kam motion',
};
let lang = 'en';
export const getLang = () => lang;
export const T = s => (lang === 'hi' && HI[s]) || s;
/** Text props for h(): remembers the English key, so an open screen can switch language in place. */
export const tx = s => ({ 'data-t': s });
export function relabel(root) { for (const e of root.querySelectorAll('[data-t]')) e.textContent = T(e.dataset.t); for (const e of root.querySelectorAll('[data-tp]')) e.placeholder = T(e.dataset.tp); }
export function setLang(l) { lang = l === 'hi' ? 'hi' : 'en'; }
