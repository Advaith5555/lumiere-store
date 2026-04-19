/**
 * Generates PNG fallbacks + favicon.ico from public/favicon.svg
 * Run: npm run generate-favicons
 */
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");
const pngToIco = require("png-to-ico");

const root = path.join(__dirname, "..");
const publicDir = path.join(root, "public");
const svgPath = path.join(publicDir, "favicon.svg");

async function main() {
  const svg = fs.readFileSync(svgPath);

  const out16 = path.join(publicDir, "favicon-16x16.png");
  const out32 = path.join(publicDir, "favicon-32x32.png");
  const out192 = path.join(publicDir, "icon-192.png");
  const apple = path.join(publicDir, "apple-touch-icon.png");

  await sharp(svg).resize(16, 16).png({ compressionLevel: 9 }).toFile(out16);
  await sharp(svg).resize(32, 32).png({ compressionLevel: 9 }).toFile(out32);
  await sharp(svg).resize(192, 192).png({ compressionLevel: 9 }).toFile(out192);
  await sharp(svg).resize(180, 180).png({ compressionLevel: 9 }).toFile(apple);

  const buf16 = fs.readFileSync(out16);
  const buf32 = fs.readFileSync(out32);
  const ico = await pngToIco([buf16, buf32]);
  fs.writeFileSync(path.join(publicDir, "favicon.ico"), ico);

  console.log("OK:", "favicon-16x16.png", "favicon-32x32.png", "apple-touch-icon.png", "icon-192.png", "favicon.ico");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
