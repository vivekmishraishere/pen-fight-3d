// Room server: a Durable Object per room code. Relays messages and keeps pens + last match state for reconnects.
import { DurableObject } from 'cloudflare:workers';
const HOLD = 60_000;

export class Room extends DurableObject {
  async fetch(req) {
    const id = new URL(req.url).searchParams.get('id');
    const room = (await this.ctx.storage.get('room')) ?? { ids: [], gone: [], pens: [], state: null };
    let seat = room.ids.indexOf(id);
    if (seat < 0) seat = [0, 1].find(i => !room.ids[i] || (!this.ctx.getWebSockets(String(i)).length && Date.now() - room.gone[i] > HOLD)) ?? -1;
    const [client, ws] = Object.values(new WebSocketPair());
    if (seat < 0 || !id) { ws.accept(); ws.close(4000, 'full'); return new Response(null, { status: 101, webSocket: client }); }
    // Both seats expired: this is a new match.
    if (room.ids[seat] !== id && !this.ctx.getWebSockets().length) Object.assign(room, { pens: [], state: null });
    for (const old of this.ctx.getWebSockets(String(seat))) { old.serializeAttachment({ seat, replaced: true }); old.close(4002, 'replaced'); }
    room.ids[seat] = id; room.gone[seat] = Date.now();
    await this.ctx.storage.put('room', room);
    this.ctx.acceptWebSocket(ws, [String(seat)]); ws.serializeAttachment({ seat });
    const both = [0, 1].map(i => this.ctx.getWebSockets(String(i)).find(s => !s.deserializeAttachment().replaced));
    if (both[0] && both[1]) both.forEach((s, i) => s.send(JSON.stringify({ t: 'start', seat: i, pens: room.pens, state: room.state })));
    return new Response(null, { status: 101, webSocket: client });
  }
  async webSocketMessage(ws, text) {
    if (typeof text !== 'string' || text.length > 4096) return;
    const m = JSON.parse(text), { seat } = ws.deserializeAttachment(), room = await this.ctx.storage.get('room');
    if (m.t === 'save') room.state = m.state;
    else if (m.t === 'reset') { room.pens = []; room.state = null; }
    else { if (m.t === 'pen') room.pens[seat] = m.id; this.others(ws).forEach(s => s.send(text)); }
    await this.ctx.storage.put('room', room);
  }
  others(ws) { return this.ctx.getWebSockets().filter(s => s !== ws && s.readyState === 1); }
  async webSocketClose(ws) {
    const { seat, replaced } = ws.deserializeAttachment();
    try { ws.close(1000); } catch {}
    if (replaced) return;
    const room = await this.ctx.storage.get('room'); room.gone[seat] = Date.now();
    await this.ctx.storage.put('room', room);
    this.others(ws).forEach(s => s.send('{"t":"left"}'));
  }
}

export default {
  fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname !== '/pf' || req.headers.get('Upgrade') !== 'websocket') return new Response('Not found', { status: 404 });
    return env.ROOM.get(env.ROOM.idFromName(url.searchParams.get('room') ?? '')).fetch(req);
  },
};
