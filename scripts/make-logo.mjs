// Builds the site logo files from the official Reapecks artwork (Spotify artist image).
// Run: node scripts/make-logo.mjs   (re-run if the Spotify artwork changes)
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const data = JSON.parse(fs.readFileSync(path.join("src", "data", "real.json"), "utf8"));
const src = data.spotify.image; // 640x640, white lettering on black
const res = await fetch(src);
if (!res.ok) throw new Error(`Could not download ${src}: ${res.status}`);
const input = Buffer.from(await res.arrayBuffer());

fs.mkdirSync(path.join("public", "brand"), { recursive: true });

// 1) Transparent wordmark: brightness becomes opacity, so the black background disappears
//    and the brush edges / splatter keep their soft falloff.
const { data: px, info } = await sharp(input).removeAlpha().greyscale().raw().toBuffer({ resolveWithObject: true });
const rgba = Buffer.alloc(info.width * info.height * 4);
for (let i = 0; i < info.width * info.height; i++) {
  const lum = px[i];
  const a = Math.max(0, Math.min(255, Math.round((lum - 28) * 1.35))); // drop JPEG noise in the black
  rgba[i * 4] = 255;
  rgba[i * 4 + 1] = 255;
  rgba[i * 4 + 2] = 255;
  rgba[i * 4 + 3] = a;
}
const transparent = sharp(rgba, { raw: { width: info.width, height: info.height, channels: 4 } });

// crop tight to the lettering (ignore faint specks when finding the bounds)
const alpha = Buffer.from(rgba.filter((_, i) => i % 4 === 3));
let minX = info.width, minY = info.height, maxX = 0, maxY = 0;
for (let y = 0; y < info.height; y++)
  for (let x = 0; x < info.width; x++)
    if (alpha[y * info.width + x] > 140) {
      minX = Math.min(minX, x);
      maxX = Math.max(maxX, x);
      minY = Math.min(minY, y);
      maxY = Math.max(maxY, y);
    }
const pad = 6;
const box = {
  left: Math.max(0, minX - pad),
  top: Math.max(0, minY - pad),
  width: Math.min(info.width, maxX + pad) - Math.max(0, minX - pad),
  height: Math.min(info.height, maxY + pad) - Math.max(0, minY - pad),
};
const logoFile = path.join("public", "brand", "reapecks-logo.png");
await transparent.extract(box).png({ compressionLevel: 9 }).toFile(logoFile);
console.log(`wordmark ${box.width}x${box.height} -> ${logoFile}`);

// 2) Square icons: the full wordmark, cropped tight, on black (as on Spotify).
//    The brush letters overlap, so cropping a single letter would cut strokes – the whole word is used.
const word = await sharp(logoFile).png().toBuffer();
const sq = await sharp(word)
  .resize(488, 488, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .extend({ top: 12, bottom: 12, left: 12, right: 12, background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .flatten({ background: "#000000" })
  .png()
  .toBuffer();
await sharp(sq).resize(512, 512).png().toFile(path.join("src", "app", "icon.png"));
await sharp(sq).resize(180, 180).png().toFile(path.join("src", "app", "apple-icon.png"));
console.log("icons -> src/app/icon.png, src/app/apple-icon.png");
