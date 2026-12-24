// Two-player room relay on the same port as the game (path /pf), so one tunnel covers both.
import { WebSocketServer } from 'ws';
export default function relay() {
  const rooms = new Map();
  const attach = server => {
    const wss = new WebSocketServer({ noServer: true, maxPayload: 4096 });
    server.httpServer.on('upgrade', (req, sock, head) => {
      const url = new URL(req.url, 'http://x'); if (url.pathname !== '/pf') return;
      wss.handleUpgrade(req, sock, head, ws => {
        const id = url.searchParams.get('room'), room = rooms.get(id) ?? [];
        if (room.length >= 2) return ws.close(4000, 'full');
        rooms.set(id, room); room.push(ws);
        ws.on('error', () => {});
        ws.on('message', m => room.forEach(o => o !== ws && o.send(String(m))));
        ws.on('close', () => { room.splice(room.indexOf(ws), 1); room.forEach(o => o.send('{"t":"left"}')); if (!room.length) rooms.delete(id); });
        if (room.length === 2) room.forEach((o, i) => o.send(JSON.stringify({ t: 'start', host: i === 0 })));
      });
    });
  };
  return { name: 'pen-fight-relay', configureServer: attach, configurePreviewServer: attach };
}
