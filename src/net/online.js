// Online 1v1. Each player sees themself as 'player' (near side); the other side's data is turned 180 degrees.
// The player who flicked is the authority on where the pens stopped and who won.
import { Match } from '../story/fight.js';
import { PenFight } from '../pens/index.js';

const flip = w => (w === 'player' ? 'rival' : w === 'rival' ? 'player' : w);
const turnPose = ({ p, q }) => ({ p: { x: -p.x, y: p.y, z: -p.z }, q: { x: q.z, y: q.w, z: -q.x, w: -q.y } });
const mirror = s => ({ player: turnPose(s.rival), rival: turnPose(s.player) });

function connect(room, onLeft) {
  const ws = new WebSocket(`${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}/pf?room=${encodeURIComponent(room)}`);
  const box = {}, waiting = {};
  ws.onmessage = e => { const m = JSON.parse(e.data); if (m.t === 'left') return onLeft('Your friend left the match.'); if (waiting[m.t]) { waiting[m.t](m); delete waiting[m.t]; } else (box[m.t] ??= []).push(m); };
  ws.onclose = e => onLeft(e.code === 4000 ? 'This room already has two players.' : 'Connection lost.');
  return {
    send: m => ws.send(JSON.stringify(m)),
    next: t => new Promise(r => box[t]?.length ? r(box[t].shift()) : (waiting[t] = r)),
    close: () => { ws.onclose = ws.onmessage = null; ws.close(); },
  };
}

class OnlineMatch extends Match {
  async run() {
    const { g, net, host } = this, { ui, audio, e, cast } = g, P = cast.get('player'), R = cast.get(this.rival), A = this.A = g.arena;
    this.table = { x: A.x, z: A.z, hx: .65, hz: .275, y: A.y };
    const names = [g.state.name, 'Friend'];
    const f = this.f = await PenFight.create({ parent: e.scene, center: { x: A.x, y: A.y, z: A.z }, halfX: .65, halfZ: .275, playerPen: this.playerPen, rivalPen: this.rivalPen });
    this._input(); this._events(P, R); this.off.push(e.onUpdate((dt, r) => this._tick(dt, r)));
    f.on('flick', d => { if (d.who === 'player') net.send({ t: 'shot', strike: d.strike, power: d.power, dir: { x: d.dir.x, z: d.dir.z } }); });
    R.play(R.female ? 'sit_idle_f' : 'sit_idle', { fade: .3 }); this.stance('sit', true); this._pov(); this._showView('sit'); audio.music(this.music); g.crowdMood('watch');
    let starter = Math.random() < .5 ? 'player' : 'rival', round = 0;
    while (Math.max(...this.scores) < 2) {
      round++; if (round > 1) { f.reset(); await e.wait(.6, true); } this.over = null;
      if (host) net.send({ t: 'round', pose: f.core.snapshot(), starter });
      else { const m = await net.next('round'); this._apply(mirror(m.pose)); starter = flip(m.starter); }
      let who = starter;
      while (!this.over) { f.setTurn(who); ui.hud({ show: true, round, scores: this.scores, turn: who, names }); if (who === 'player') await this._mine(P, R); else await this._theirs(P, R); who = flip(who); }
      const w = this.over; this.scores[w === 'player' ? 0 : 1]++; starter = flip(w);
      ui.hud({ show: true, round, scores: this.scores, turn: null, names }); await this._roundEnd(w, P, R);
    }
    this.dispose(); return { win: this.scores[0] > this.scores[1], scores: this.scores, stats: this.stats };
  }
  _apply(pose) { const c = this.f.core; for (const w of ['player', 'rival']) c.sim.setPose(w, pose[w]); c.state = 'idle'; c.winner = null; }
  async _mine(P, R) {
    this.watchRival = false; this.mine = true; R.lookAt(this.f.playerObj);
    await this._rest(); this.mine = false;
    this.net.send({ t: 'result', pose: this.f.core.snapshot(), winner: this.over });
    await this._settle(P, R); await this.g.e.wait(.35, true);
  }
  async _theirs(P, R) {
    const { g, f, net } = this; this.watchRival = true;
    const s = await net.next('shot'), dir = new g.THREE.Vector3(-s.dir.x, 0, -s.dir.z).normalize(); this.watchRival = false;
    R.flickReach(f.rivalObj.getWorldPosition(new g.THREE.Vector3()), dir, .4 + s.power * .6, this.table); await g.e.wait(.75); R.flickRelease();
    f.rivalFlick({ strike: s.strike, power: s.power, dir }); await this._rest();
    const r = await net.next('result'); this._apply(mirror(r.pose)); this.over = flip(r.winner);
    await this._settle(P, R); await g.e.wait(.35, true);
  }
}

export async function playOnline(g, story, room) {
  const { ui, audio, cast } = g;
  if (!room) { room = Math.random().toString(36).slice(2, 8); history.replaceState(null, '', '?room=' + room); }
  await cast.ready; story.jumpClass(); story.arena('arjun'); g.world.setMood('arena', 1.2);
  let done = false;
  const net = connect(room, text => { if (done) return; done = true; alert(text); location.assign(location.pathname); });
  ui.toast('Waiting for your friend. Send them this page’s link.', { ms: 8000 });
  const { host } = await net.next('start');
  const pen = await story.pickPen(false, true);
  net.send({ t: 'pen', id: pen }); ui.toast('Waiting for your friend to pick a pen.', { ms: 4000 });
  const theirs = (await net.next('pen')).id;
  const m = story.match = new OnlineMatch(g, { rival: 'arjun', playerPen: pen, rivalPen: theirs, music: 'fight', net, host });
  const r = await m.run(); done = true; net.close();
  await ui.result({ win: r.win, title: r.win ? 'You win' : 'You lose', text: `${r.scores[0]} : ${r.scores[1]}`, stats: r.stats, actions: [{ id: 'again', label: 'Play again' }] });
  location.reload();
}
