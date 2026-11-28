import "server-only";

type Send = (event: string, data: unknown) => void;

// Survives dev hot-reloads. In-memory: run a single `next start` process (or swap for Redis pub/sub when scaling out).
const g = globalThis as unknown as { __rpkHub?: Map<string, Send> };
const clients: Map<string, Send> = (g.__rpkHub ??= new Map());

export const online = () => clients.size;

export function join(id: string, send: Send) {
  clients.set(id, send);
  broadcast("presence", { online: online() });
}

export function leave(id: string) {
  if (clients.delete(id)) broadcast("presence", { online: online() });
}

/** To every connected visitor — never put personal data here. */
export function broadcast(event: string, data: unknown) {
  for (const [id, send] of clients) {
    try {
      send(event, data);
    } catch {
      clients.delete(id);
    }
  }
}
