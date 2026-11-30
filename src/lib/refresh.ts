import "server-only";
import { revalidatePath, revalidateTag } from "next/cache";
// @ts-expect-error – plain JS module shared with scripts/fetch-real-data.mjs
import { DATA_TAG } from "./sources.mjs";

let last = 0;

/**
 * Drops the cached Spotify / YouTube data and every rendered page, so the next visitor
 * gets freshly fetched data. Throttled: platforms push bursts of notifications.
 * Returns false when it was skipped because of the throttle.
 */
export function refreshSiteData(reason: string, minGapMs = 20_000) {
  const now = Date.now();
  if (now - last < minGapMs) return false;
  last = now;
  revalidateTag(DATA_TAG as string, { expire: 0 });
  revalidatePath("/", "layout");
  console.log(`[refresh] site data refreshed (${reason})`);
  return true;
}
