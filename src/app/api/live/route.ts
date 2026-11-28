import { join, leave, online } from "@/lib/live-hub";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/**
 * Server-Sent Events stream: `presence` (visitors online) + `activity` (anonymous site activity).
 */
export async function GET(req: Request) {
  const id = crypto.randomUUID();
  const encoder = new TextEncoder();
  let ping: ReturnType<typeof setInterval> | undefined;
  const cleanup = () => {
    clearInterval(ping);
    leave(id);
  };

  const stream = new ReadableStream({
    start(controller) {
      const send = (event: string, data: unknown) =>
        controller.enqueue(encoder.encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`));
      join(id, send);
      send("presence", { online: online() });
      ping = setInterval(() => {
        try {
          controller.enqueue(encoder.encode(`: ping\n\n`));
        } catch {
          cleanup();
        }
      }, 20000);
      req.signal.addEventListener("abort", () => {
        cleanup();
        try {
          controller.close();
        } catch {}
      });
    },
    cancel: cleanup,
  });

  return new Response(stream, {
    headers: {
      "content-type": "text/event-stream; charset=utf-8",
      "cache-control": "no-cache, no-transform",
      connection: "keep-alive",
      "x-accel-buffering": "no",
    },
  });
}
