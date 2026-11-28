// Refreshes the real-data snapshot used by the site: npm run fetch-data
import fs from "node:fs";
import path from "node:path";
import { fetchAll } from "../src/lib/sources.mjs";

const file = path.join(process.cwd(), "src", "data", "real.json");
const previous = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : null;
const data = await fetchAll(previous);
fs.writeFileSync(file, JSON.stringify(data, null, 2));
const s = data.spotify, y = data.youtube;
console.log(`Spotify: ${s?.name} · ${s?.monthlyListeners} monthly listeners · ${s?.topTracks?.length} top tracks (${s?.topTracks?.filter((t) => t.previewUrl).length} with previews)`);
console.log(`YouTube: ${y?.name} · ${y?.subscribers} · ${y?.videoCount} · ${y?.episodes?.length} episodes · ${y?.shorts?.length} shorts`);
console.log(`Podcast (Spotify): ${data.podcastSpotify?.showName} · latest: ${data.podcastSpotify?.latestEpisode?.title}`);
console.log(`Saved ${file}`);
