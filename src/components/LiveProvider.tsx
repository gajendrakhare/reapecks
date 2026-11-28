"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { toast } from "@/lib/events";

export interface LiveEvent {
  id: string;
  type: string;
  message: string;
  at: number;
}

const LiveCtx = createContext<{ online: number; connected: boolean; feed: LiveEvent[] }>({ online: 0, connected: false, feed: [] });
export const useLive = () => useContext(LiveCtx);

/** Subscribes to /api/live (Server-Sent Events): live visitor count + site activity feed. */
export default function LiveProvider({ children }: { children: React.ReactNode }) {
  const [online, setOnline] = useState(0);
  const [connected, setConnected] = useState(false);
  const [feed, setFeed] = useState<LiveEvent[]>([]);

  useEffect(() => {
    let es: EventSource | null = null;
    let retry: number | undefined;
    const connect = () => {
      es = new EventSource("/api/live");
      es.addEventListener("open", () => setConnected(true));
      es.addEventListener("presence", (e) => setOnline(JSON.parse((e as MessageEvent).data).online));
      es.addEventListener("activity", (e) => {
        const ev = JSON.parse((e as MessageEvent).data) as LiveEvent & { origin?: string };
        setFeed((f) => [ev, ...f].slice(0, 20));
        if (ev.origin !== sessionStorage.getItem("rpk-client")) toast(ev.message, "live");
      });
      es.addEventListener("error", () => {
        setConnected(false);
        es?.close();
        retry = window.setTimeout(connect, 5000);
      });
    };
    connect();
    return () => {
      es?.close();
      window.clearTimeout(retry);
    };
  }, []);

  return <LiveCtx.Provider value={{ online, connected, feed }}>{children}</LiveCtx.Provider>;
}
