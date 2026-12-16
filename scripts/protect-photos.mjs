// Run: npm run protect
// originals/ (never committed) -> public/photos/ (small, watermarked copies)
import bmp from "bmp-js";
import { mkdir, readFile, readdir } from "node:fs/promises";
import { parse } from "node:path";
import sharp from "sharp";

await mkdir("public/photos", { recursive: true });
for (const file of await readdir("originals")) {
  if (!/\.(jpe?g|png|tiff?|webp|bmp)$/i.test(file)) continue;
  const bytes = await readFile(`originals/${file}`);
  let input = sharp(bytes);
  if (bytes.subarray(0, 2).toString() === "BM") {
    // bitmap files (even when named .jpg); bmp-js returns pixels as ABGR
    const { data, width, height } = bmp.decode(bytes);
    for (let i = 0; i < data.length; i += 4) {
      [data[i], data[i + 1], data[i + 2], data[i + 3]] = [data[i + 3], data[i + 2], data[i + 1], 255];
    }
    input = sharp(data, { raw: { width, height, channels: 4 } });
  }
  const { data, info } = await input
    .rotate()
    .png()
    .resize(1400, 1400, { fit: "inside", withoutEnlargement: true })
    .toBuffer({ resolveWithObject: true });
  const mark = `<svg xmlns="http://www.w3.org/2000/svg" width="${info.width}" height="${info.height}">
    <defs><pattern id="p" width="300" height="180" patternUnits="userSpaceOnUse" patternTransform="rotate(-25)">
      <text x="20" y="90" font-family="monospace" font-size="28" fill="white" fill-opacity="0.35"
        stroke="black" stroke-opacity="0.2">© Tati Muniz</text>
    </pattern></defs>
    <rect width="100%" height="100%" fill="url(#p)"/></svg>`;
  await sharp(data)
    .composite([{ input: Buffer.from(mark) }])
    .withExif({ IFD0: { Copyright: "© Tati Muniz. All rights reserved. No AI training." } })
    .jpeg({ quality: 80 })
    .toFile(`public/photos/${parse(file).name}.jpg`);
  console.log("protected", file);
}
