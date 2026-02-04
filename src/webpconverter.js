// convert-to-webp.js
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

// Supported input formats
const VALID_EXTENSIONS = [".jpg", ".jpeg", ".png", ".bmp", ".gif", ".tiff"];
const ALL_EXTENSIONS = [...VALID_EXTENSIONS, ".webp"];

// Recursively walk directories
function walkDirectory(dir, fileList = []) {
  const files = fs.readdirSync(dir);

  files.forEach((file) => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      walkDirectory(filePath, fileList);
    } else {
      fileList.push(filePath);
    }
  });

  return fileList;
}

// Convert image → WEBP & delete original
async function convertToWebp(filePath, config) {
  const ext = path.extname(filePath).toLowerCase();

  if (!VALID_EXTENSIONS.includes(ext)) return;

  const base = filePath.slice(0, -ext.length);
  const outputFile = base + ".webp";

  try {
    await sharp(filePath)
      .webp({ quality: config.WEBP_QUALITY })
      .toFile(outputFile);

    console.log(
      `✅ Converted: ${path.basename(filePath)} → ${path.basename(outputFile)}`,
    );

    // Remove original file
    fs.unlinkSync(filePath);
    console.log(`🗑️  Removed original: ${path.basename(filePath)}`);
  } catch (err) {
    console.error(`❌ Error converting ${filePath}:`, err.message);
  }
}

// Remove duplicate non-webp versions
function removeDuplicates(files) {
  const grouped = {};

  // Group by basename
  files.forEach((file) => {
    const ext = path.extname(file).toLowerCase();
    if (!ALL_EXTENSIONS.includes(ext)) return;

    const basename = file.replace(ext, "");

    if (!grouped[basename]) grouped[basename] = [];
    grouped[basename].push({ file, ext });
  });

  // Remove duplicates
  Object.values(grouped).forEach((group) => {
    const hasWebp = group.some((f) => f.ext === ".webp");

    if (hasWebp) {
      group.forEach((f) => {
        if (f.ext !== ".webp") {
          try {
            fs.unlinkSync(f.file);
            console.log(`🧹 Removed duplicate: ${path.basename(f.file)}`);
          } catch (err) {
            console.error(`❌ Error removing ${f.file}:`, err.message);
          }
        }
      });
    }
  });
}

async function convertImageToWebpMain(config) {
  console.log("\n🔄 WebP Converter Started!\n");
  console.log(`📁 Scanning: ${config.ROOT_FOLDER}`);

  const files = walkDirectory(config.ROOT_FOLDER);
  console.log(`📁 Found ${files.length} files\n`);

  // Convert everything
  for (const file of files) {
    await convertToWebp(file, config);
  }

  // After conversion, scan again to remove duplicates
  const updatedFiles = walkDirectory(config.ROOT_FOLDER);
  removeDuplicates(updatedFiles);

  console.log(
    "\n✅ WEBP CONVERSION COMPLETE! All images converted & originals cleaned.\n",
  );
}

module.exports = convertImageToWebpMain;
