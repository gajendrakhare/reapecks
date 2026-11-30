import "server-only";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";

/**
 * Total unique-visitor counter, kept in a small JSON file.
 * The default folder (~/reapecks-data) is OUTSIDE the deployed app (~/reapecks-app), so deploys never reset it.
 * Override with DATA_DIR. VISITS_START adds a starting offset (e.g. visitors from before the counter existed).
 */
const DIR = process.env.DATA_DIR || path.join(os.homedir(), "reapecks-data");
const FILE = path.join(DIR, "visits.json");
const START = Number(process.env.VISITS_START) || 0;

interface Store {
  total: number;
  since: string;
}

let queue: Promise<unknown> = Promise.resolve();

async function read(): Promise<Store> {
  try {
    const s = JSON.parse(await fs.readFile(FILE, "utf8")) as Store;
    return { total: Number(s.total) || 0, since: s.since || new Date().toISOString() };
  } catch {
    return { total: 0, since: new Date().toISOString() };
  }
}

/** Current total (with the VISITS_START offset). */
export async function visitorTotal() {
  return (await read()).total + START;
}

/** Counts one new visitor and returns the new total. Writes are serialised and atomic. */
export function addVisitor(): Promise<number> {
  const run = queue.then(async () => {
    const s = await read();
    s.total += 1;
    await fs.mkdir(DIR, { recursive: true });
    const tmp = `${FILE}.${process.pid}.tmp`;
    await fs.writeFile(tmp, JSON.stringify(s));
    await fs.rename(tmp, FILE);
    return s.total + START;
  });
  queue = run.catch(() => {});
  return run;
}
