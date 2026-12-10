import fs from "fs";
import path from "path";
import sharp from "sharp";

const BACKUP_ROOT = path.resolve("_media_backup/assets");
const PUBLIC_ROOT = path.resolve("public/assets");

async function ensureDir(dir) {
  await fs.promises.mkdir(dir, { recursive: true });
}

async function toBlurDataUrl(inputPath) {
  const buf = await sharp(inputPath).resize(16).webp({ quality: 40 }).toBuffer();
  return `data:image/webp;base64,${buf.toString("base64")}`;
}

async function optimizeFolder(relSubdir, maxWidth, quality, removeOldJpg = true) {
  const srcDir = path.join(BACKUP_ROOT, relSubdir);
  const dstDir = path.join(PUBLIC_ROOT, relSubdir);
  await ensureDir(dstDir);

  const blurMap = {};
  const entries = await fs.promises.readdir(srcDir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.isDirectory()) {
      const subMap = await optimizeFolder(path.join(relSubdir, entry.name), maxWidth, quality, removeOldJpg);
      Object.assign(blurMap, subMap);
      continue;
    }
    const ext = path.extname(entry.name).toLowerCase();
    if (![".jpg", ".jpeg", ".png", ".webp"].includes(ext)) continue;

    const srcFile = path.join(srcDir, entry.name);
    const baseName = path.basename(entry.name, ext);
    const outFile = path.join(dstDir, `${baseName}.webp`);

    await sharp(srcFile)
      .rotate()
      .resize({ width: maxWidth, withoutEnlargement: true })
      .webp({ quality, effort: 5 })
      .toFile(outFile);

    const publicUrl = `/${path.posix.join("assets", relSubdir.replace(/\\/g, "/"), `${baseName}.webp`)}`;
    blurMap[publicUrl] = await toBlurDataUrl(outFile);

    if (removeOldJpg && ext !== ".webp") {
      const oldPublic = path.join(dstDir, entry.name);
      if (fs.existsSync(oldPublic)) {
        await fs.promises.unlink(oldPublic);
      }
    }
  }
  return blurMap;
}

async function optimizeBranding() {
  const srcDir = path.join(BACKUP_ROOT, "branding");
  const dstDir = path.join(PUBLIC_ROOT, "branding");
  await ensureDir(dstDir);

  const pngFiles = [
    { name: "leaf1.png", width: 420 },
    { name: "leaf2.png", width: 420 },
    { name: "name_logo.png", width: 640 },
    { name: "tandur_logo_badge.png", width: 420 },
    { name: "tandur_logo_dark.png", width: 512 },
    { name: "tandur_logo_light.png", width: 512 },
  ];

  for (const cfg of pngFiles) {
    const src = path.join(srcDir, cfg.name);
    if (!fs.existsSync(src)) continue;
    await sharp(src)
      .resize({ width: cfg.width, withoutEnlargement: true })
      .png({ compressionLevel: 9, palette: true, quality: 85 })
      .toFile(path.join(dstDir, cfg.name));
  }

  const jpgToWebp = [
    { name: "12.jpg", width: 1080, quality: 82 },
    { name: "rattan_bg.jpg", width: 1200, quality: 78 },
    { name: "sign_board.jpg", width: 1600, quality: 84 },
    { name: "tandur_logo_square.jpg", width: 1080, quality: 85 },
  ];

  for (const cfg of jpgToWebp) {
    const src = path.join(srcDir, cfg.name);
    if (!fs.existsSync(src)) continue;
    const base = path.basename(cfg.name, path.extname(cfg.name));
    await sharp(src)
      .resize({ width: cfg.width, withoutEnlargement: true })
      .webp({ quality: cfg.quality })
      .toFile(path.join(dstDir, `${base}.webp`));

    const oldFile = path.join(dstDir, cfg.name);
    if (fs.existsSync(oldFile)) await fs.promises.unlink(oldFile);
  }

  // Generate 1200x630 Open Graph Images for Kitchen & Bar
  const kitchenBg = path.join(BACKUP_ROOT, "gallery/01_copy.jpg");
  const barBg = path.join(BACKUP_ROOT, "gallery/mocktail_1.jpg");

  if (fs.existsSync(kitchenBg)) {
    const svgOverlay = Buffer.from(`
      <svg width="1200" height="630">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#1A110B" stop-opacity="0.88"/>
            <stop offset="60%" stop-color="#1A110B" stop-opacity="0.62"/>
            <stop offset="100%" stop-color="#1A110B" stop-opacity="0.28"/>
          </linearGradient>
        </defs>
        <rect width="1200" height="630" fill="url(#g)"/>
        <rect x="42" y="42" width="1116" height="546" fill="none" stroke="#BA8F4D" stroke-opacity="0.6" stroke-width="2" rx="18"/>
        <text x="90" y="210" font-family="Georgia, serif" font-size="22" letter-spacing="6" fill="#E6C58D">OAKVILLE, ONTARIO</text>
        <text x="90" y="305" font-family="Georgia, serif" font-size="88" fill="#FAF6F0">tandùr Kitchen &amp; Bar</text>
        <text x="90" y="370" font-family="Georgia, serif" font-size="34" font-style="italic" fill="#DEAA90">Flavours Rooted in Heritage</text>
        <text x="90" y="455" font-family="Arial, sans-serif" font-size="24" fill="#F4EDE2">900°F Charcoal Tandoor • Stuffed Kulchas • Craft Cocktails</text>
        <text x="90" y="510" font-family="Arial, sans-serif" font-size="20" fill="#CFA76E">2501 Third Line Unit # D4 • (905) 582-1253</text>
      </svg>
    `);
    await sharp(kitchenBg)
      .resize(1200, 630, { fit: "cover" })
      .composite([{ input: svgOverlay }])
      .jpeg({ quality: 86 })
      .toFile(path.join(dstDir, "og-kitchen.jpg"));
  }

  if (fs.existsSync(barBg)) {
    const svgOverlayBar = Buffer.from(`
      <svg width="1200" height="630">
        <defs>
          <linearGradient id="gb" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#120B08" stop-opacity="0.92"/>
            <stop offset="62%" stop-color="#120B08" stop-opacity="0.68"/>
            <stop offset="100%" stop-color="#120B08" stop-opacity="0.25"/>
          </linearGradient>
        </defs>
        <rect width="1200" height="630" fill="url(#gb)"/>
        <rect x="42" y="42" width="1116" height="546" fill="none" stroke="#BA8F4D" stroke-opacity="0.65" stroke-width="2" rx="18"/>
        <text x="90" y="210" font-family="Georgia, serif" font-size="22" letter-spacing="6" fill="#BA8F4D">OAKVILLE EVENING SANCTUARY</text>
        <text x="90" y="305" font-family="Georgia, serif" font-size="82" fill="#F5ECE0">tandùr Craft Bar</text>
        <text x="90" y="370" font-family="Georgia, serif" font-size="34" font-style="italic" fill="#D98A3C">Botanical Mixology &amp; Fine Spirits</text>
        <text x="90" y="455" font-family="Arial, sans-serif" font-size="24" fill="#C4B3A1">Saffron &amp; Cardamom Cocktails • Zero-Proof Mocktails • Small Bites</text>
        <text x="90" y="510" font-family="Arial, sans-serif" font-size="20" fill="#BA8F4D">Open Daily 12:00 PM – 10:00 PM • 2501 Third Line Unit # D4</text>
      </svg>
    `);
    await sharp(barBg)
      .resize(1200, 630, { fit: "cover", position: "center" })
      .composite([{ input: svgOverlayBar }])
      .jpeg({ quality: 86 })
      .toFile(path.join(dstDir, "og-bar.jpg"));
  }
}

async function main() {
  console.log("Optimizing dishes...");
  const dishBlur = await optimizeFolder("dishes", 1000, 82, true);
  console.log("Optimizing gallery...");
  const galleryBlur = await optimizeFolder("gallery", 1440, 82, true);
  console.log("Optimizing branding & OG images...");
  await optimizeBranding();

  const allBlur = { ...dishBlur, ...galleryBlur };
  const tsOut = `// Auto-generated by scripts/optimize-media.mjs\nexport const imageBlurData: Record<string, string> = ${JSON.stringify(allBlur, null, 2)};\n`;
  await fs.promises.writeFile(path.resolve("src/data/imageBlurData.ts"), tsOut, "utf8");
  console.log(`Generated blur placeholders for ${Object.keys(allBlur).length} images.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

