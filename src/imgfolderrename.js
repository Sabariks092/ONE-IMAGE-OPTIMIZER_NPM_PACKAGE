const fs = require("fs").promises;
const path = require("path");

async function renameImagesInSubfolders(config) {
  console.log("\n🏷️  Image Renamer Started!\n");
  console.log(`📁 Scanning: ${config.ROOT_FOLDER}\n`);

  try {
    // Read top-level subfolders in images directory
    const subfolders = await fs.readdir(config.ROOT_FOLDER, {
      withFileTypes: true,
    });

    let totalRenamed = 0;

    for (const subfolder of subfolders) {
      if (subfolder.isDirectory()) {
        const folderName = subfolder.name.replace(/\s+/g, ""); // Remove all spaces from folder name
        const subfolderPath = path.join(config.ROOT_FOLDER, subfolder.name);

        console.log(`📂 Processing subfolder: ${folderName}`);

        // Read all files in this subfolder
        const files = await fs.readdir(subfolderPath);

        let imageCounter = 1;

        for (const file of files) {
          const filePath = path.join(subfolderPath, file);
          const stat = await fs.stat(filePath);

          // Check if it's a file (not directory) and is an image
          if (stat.isFile() && /\.(jpg|jpeg|png|gif|webp|bmp)$/i.test(file)) {
            const ext = path.extname(file);
            const newFileName = `${folderName}image${imageCounter}${ext}`;
            const newFilePath = path.join(subfolderPath, newFileName);

            try {
              await fs.rename(filePath, newFilePath);
              console.log(`  ✅ Renamed: ${file} → ${newFileName}`);
              imageCounter++;
              totalRenamed++;
            } catch (err) {
              console.error(`  ❌ Error renaming ${file}:`, err.message);
            }
          }
        }
      }
    }

    console.log(`\n✅ RENAMING COMPLETE! ${totalRenamed} images renamed\n`);
  } catch (err) {
    console.error("❌ Error:", err.message);
  }
}

module.exports = renameImagesInSubfolders;
