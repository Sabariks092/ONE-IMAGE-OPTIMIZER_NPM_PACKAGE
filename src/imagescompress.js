// image-compressor.js - Compress images larger than threshold
const fs = require("fs").promises;
const path = require("path");
const sharp = require("sharp");
const fse = require("fs-extra");

/**
 * Direct in-place compression (no temp files!)
 */
async function compressImage(imagePath, config) {
  console.log(`\n🗜️  Compressing: ${path.basename(imagePath)}`);

  try {
    await waitAndUnlock(imagePath);

    const MB_THRESHOLD = config.COMPRESS_THRESHOLD_MB * 1024 * 1024;

    let buffer = await sharp(imagePath)
      .resize({
        width: config.MAX_WIDTH,
        height: config.MAX_HEIGHT,
        fit: "inside",
        withoutEnlargement: true,
      })
      .webp({ quality: config.WEBP_QUALITY, effort: 4 })
      .toBuffer();

    if (buffer.length > MB_THRESHOLD) {
      console.log("🔄 Ultra compression...");
      buffer = await sharp(buffer)
        .resize({ width: 1600, height: 900, fit: "inside" })
        .jpeg({ quality: config.JPEG_QUALITY, mozjpeg: true })
        .toBuffer();
    }

    await fse.writeFile(imagePath, buffer);

    const stats = await fs.stat(imagePath);
    console.log(`✅ SUCCESS: ${(stats.size / (1024 * 1024)).toFixed(2)}MB`);

    return true;
  } catch (err) {
    console.error(`❌ FAILED: ${err.message}`);
    return false;
  }
}

/**
 * Windows file unlocker
 */
async function waitAndUnlock(filePath) {
  for (let i = 0; i < 10; i++) {
    try {
      await fs.access(filePath);
      return;
    } catch {
      console.log(`⏳ Waiting for lock release... (${i + 1}/10)`);
      await new Promise((r) => setTimeout(r, 800));
    }
  }
  console.log("⚠️ File locked but proceeding...");
}

/**
 * Find large images
 */
async function findLargeImages(dir, config) {
  const largeImages = [];
  const MB_THRESHOLD = config.COMPRESS_THRESHOLD_MB * 1024 * 1024;

  async function scanDir(currentDir) {
    try {
      const items = await fs.readdir(currentDir, { withFileTypes: true });

      for (const item of items) {
        const fullPath = path.join(currentDir, item.name);

        if (item.isDirectory()) {
          await scanDir(fullPath);
        } else {
          const ext = path.extname(item.name).toLowerCase();

          if (config.IMAGE_EXTENSIONS.includes(ext)) {
            try {
              const stats = await fs.stat(fullPath);

              if (stats.size > MB_THRESHOLD) {
                largeImages.push({
                  path: fullPath,
                  size: stats.size,
                  sizeMB: (stats.size / (1024 * 1024)).toFixed(2),
                  ext,
                });
                console.log(
                  `🔍 Found: ${path.basename(fullPath)} (${(stats.size / (1024 * 1024)).toFixed(2)}MB)`,
                );
              }
            } catch {}
          }
        }
      }
    } catch {}
  }

  await scanDir(dir);
  return largeImages;
}

async function compressImageMain(config) {
  console.log("\n🚀 Image Compressor Started!\n");
  console.log(`📁 Scanning: ${config.ROOT_FOLDER}`);
  console.log(`📏 Threshold: ${config.COMPRESS_THRESHOLD_MB}MB\n`);

  const largeImages = await findLargeImages(config.ROOT_FOLDER, config);

  if (largeImages.length === 0) {
    console.log("🎉 No large images found!");
    return;
  }

  console.log(`\n📊 Processing ${largeImages.length} images...\n`);

  let success = 0;

  for (let i = 0; i < largeImages.length; i++) {
    const image = largeImages[i];
    console.log(`[${i + 1}/${largeImages.length}]`);

    const result = await compressImage(image.path, config);
    if (result) success++;

    // Windows cooldown
    await new Promise((r) => setTimeout(r, 1000));
  }

  console.log(
    `\n✅ COMPRESSION COMPLETE! ${success}/${largeImages.length} succeeded\n`,
  );
}

module.exports = compressImageMain;
