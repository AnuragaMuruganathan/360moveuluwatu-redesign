// Converts the original downloads in assets-original/ into compressed WebP files in public/img/.
// Each photo gets two widths so <img srcSet> can serve the right size. Run: node scripts/optimize-images.mjs
import sharp from "sharp";
import { mkdirSync, rmSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

const SRC = "assets-original";
const OUT = "public/img";
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

// name -> [source file, widths]
const HERO = [1280, 1920];
const BIG = [800, 1440];
const MID = [640, 1080];
const map = {
  "hero-dumbbell": ["2025_03_7-1.jpg", HERO],
  "hero-pilates": ["2024_11_Hero-1920x1080-1.jpg", HERO],
  "hero-rig": ["2024_11_360-OCT-training-67-scaled.jpg", HERO],
  "hero-core": ["2024_11_16-3.jpg", HERO],
  "hero-kettlebell": ["2025_03_6-1.jpg", HERO],
  "cliff-crew": ["2024_10_IMG_8104-scaled-e1728989296118.jpg", BIG],
  "entrance": ["2024_11_66-1.jpg", MID],
  "laughs": ["2024_11_64-1.jpg", MID],
  "offer-classes": ["2024_10_3-1.jpg", MID],
  "offer-gym": ["2024_10_Website-Pics-1100x1045-1.jpg", MID],
  "offer-pilates": ["2025_10_360move-hot-pilates-studio-6sx.jpg", MID],
  "class-stronger": ["2024_11_11-2.jpg", BIG],
  "class-pilates": ["2024_11_60.jpg", BIG],
  "class-coach": ["2024_11_25-2.jpg", BIG],
  "class-gym": ["2025_03_3.jpg", BIG],
  "class-hiit": ["2024_10_360move-old-122-e1731208628789.jpg", BIG],
  "class-body": ["2024_11_56.jpg", BIG],
  "why-rules": ["2024_11_52.jpg", MID],
  "why-value": ["2024_10_Copy-of-DSC01329-1-scaled-e1731208944301.jpg", BIG],
  "why-progress": ["2024_11_62-1.jpg", MID],
  "why-coaches": ["2024_11_13-3.jpg", MID],
  "space-lobby": ["2024_10_PICTURE-LOBBY-2-2.jpg", MID],
  "space-cafe": ["2025_03_12.jpg", MID],
  "space-bar": ["2025_03_11.jpg", MID],
  "space-shop": ["2025_03_10.jpg", MID],
  "space-lounge": ["2025_03_8.jpg", MID],
  "space-studio": ["2025_03_7.jpg", MID],
  "space-cardio": ["2025_03_1.jpg", MID],
  "space-ac": ["2025_03_4.jpg", MID],
  "space-weights": ["2025_03_6.jpg", MID],
  "space-boxing": ["2025_03_9.jpg", MID],
  "team-antonio": ["2024_11_Antonio.jpg", MID],
  "team-thia": ["2024_11_Thia-1.jpg", MID],
  "team-selina": ["2024_11_6.jpg", MID],
  "team-arya": ["2024_11_Arya.jpg", MID],
  "pilates-tall": ["2025_10_360move-hot-pilates-studio-6.jpg", MID],
  "pilates-class": ["2024_11_Hero-1920x1080-1.jpg", BIG],
  "istana": ["2025_10_360move-the-istana-s.jpg", MID],
  "istana-spa": ["2025_10_360move-the-istana-spa.jpg", MID],
  // byc-sauna: top photo of the By The Cliff flyer, cut in a step below
  "plate": ["2024_11_23.png", BIG],
  "rig-duo": ["2024_11_22.png", BIG],
  "schedule": ["2024_11_137.jpg", MID],
};

let total = 0;
for (const [name, [file, widths]] of Object.entries(map)) {
  for (const w of widths) {
    const out = path.join(OUT, `${name}-${w}.webp`);
    // Hero photos are shown in greyscale; baking it in saves a live CSS filter and bytes.
    const img = sharp(path.join(SRC, file)).rotate().resize({ width: w, withoutEnlargement: true });
    await (name.startsWith("hero-") ? img.grayscale() : img).webp({ quality: 72, effort: 6 }).toFile(out);
    total += statSync(out).size;
  }
}
// Phone hero: portrait crops at full source height, centred on each subject (focal x in %).
// Same pixel density as the landscape file on a phone, at a fraction of the bytes.
const HERO_FOCUS = { "hero-dumbbell": 13, "hero-pilates": 60, "hero-rig": 45, "hero-core": 58, "hero-kettlebell": 52 };
for (const [name, fx] of Object.entries(HERO_FOCUS)) {
  const src = sharp(path.join(SRC, map[name][0])).rotate();
  const { width, height } = await src.metadata();
  const h = Math.min(height, 1080);
  const scale = h / height;
  const w = Math.round(h * 0.52);
  const sw = Math.round(width * scale);
  const left = Math.max(0, Math.min(sw - w, Math.round((sw * fx) / 100 - w / 2)));
  const out = path.join(OUT, `${name}-m.webp`);
  await sharp(path.join(SRC, map[name][0])).rotate().resize({ height: h }).extract({ left, top: 0, width: w, height: h })
    .grayscale().webp({ quality: 72, effort: 6 }).toFile(out);
  total += statSync(out).size;
}
// Logo: original lockups, resized to about 2x display size; signet for favicon
await sharp(path.join(SRC, "2024_09_360move-MainLockUp-FINAL_whiteontransparent.png")).trim().resize({ height: 140 }).webp({ quality: 90 }).toFile(path.join(OUT, "logo-white.webp"));
await sharp(path.join(SRC, "2025_10_pilates-360-white-s.png")).webp({ quality: 90 }).toFile(path.join(OUT, "pilates-mark-white.webp"));
await sharp(path.join(SRC, "2025_03_cropped-360-Favicon.png")).resize(256).png().toFile("app/icon.png");
await sharp(path.join(SRC, "2025_03_cropped-360-Favicon.png")).resize(180).png().toFile("app/apple-icon.png");
// Film grain tile for the background (replaces a live SVG noise filter).
{
  const n = 160, px = Buffer.alloc(n * n);
  for (let i = 0; i < px.length; i++) px[i] = Math.floor(Math.random() * 256);
  await sharp(px, { raw: { width: n, height: n, channels: 1 } }).webp({ quality: 60 }).toFile(path.join(OUT, "grain.webp"));
}
console.log("images:", readdirSync(OUT).length, "files,", (total / 1024 / 1024).toFixed(2), "MB photos");
// By The Cliff flyer: keep only its top photo (text inside it stays whole).
for (const w of MID) {
  await sharp(path.join(SRC, "2025_02_BTC2-e1738737614258.jpg")).extract({ left: 0, top: 0, width: 1080, height: 725 })
    .resize({ width: w }).webp({ quality: 72 }).toFile(path.join(OUT, `byc-sauna-${w}.webp`));
}
// Transparent 360 signet cut from the original lockups.
for (const c of ["white"]) {
  const buf = await sharp(path.join(SRC, `2024_09_360move-MainLockUp-FINAL_${c}ontransparent.png`)).extract({ left: 260, top: 150, width: 770, height: 770 }).png().toBuffer();
  await sharp(buf).trim().resize(560).webp({ quality: 90 }).toFile(path.join(OUT, `signet-${c}.webp`));
}
// Pre-blurred sand glow of the signet: the hero "light" fades and scales this image instead of a live blur.
{
  const sig = await sharp(path.join(OUT, "signet-white.webp")).resize(300).toBuffer();
  const pad = 106;
  await sharp(sig)
    .extend({ top: pad, bottom: pad, left: pad, right: pad, background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .tint({ r: 232, g: 214, b: 196 })
    .blur(30)
    .resize(384)
    .webp({ quality: 80, alphaQuality: 80 })
    .toFile(path.join(OUT, "signet-glow.webp"));
  await sharp(sig)
    .extend({ top: pad, bottom: pad, left: pad, right: pad, background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .tint({ r: 240, g: 224, b: 206 })
    .blur(7)
    .webp({ quality: 82, alphaQuality: 85 })
    .toFile(path.join(OUT, "signet-glow-tight.webp"));
}
// Dust: sparse warm specks on transparency, tiled over the page like the night sky in the reference.
{
  const n = 512, px = Buffer.alloc(n * n * 4);
  const dot = (x, y, a) => {
    const i = ((y % n) * n + (x % n)) * 4;
    px[i] = 232; px[i + 1] = 214; px[i + 2] = 196; px[i + 3] = Math.max(px[i + 3], a);
  };
  for (let k = 0; k < 260; k++) {
    const x = Math.floor(Math.random() * n), y = Math.floor(Math.random() * n);
    const a = Math.floor(40 + Math.random() * 150);
    dot(x, y, a);
    if (Math.random() < 0.18) { dot(x + 1, y, a >> 1); dot(x, y + 1, a >> 1); dot(x + 1, y + 1, a >> 2); }
  }
  await sharp(px, { raw: { width: n, height: n, channels: 4 } }).webp({ quality: 70, alphaQuality: 70 }).toFile(path.join(OUT, "dust.webp"));
}
