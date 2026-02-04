const fs = require("fs");
const path = require("path");

function deleteFilesRecursively(folderPath) {
  if (!fs.existsSync(folderPath)) {
    console.log("⚠️  Path does not exist:", folderPath);
    return 0;
  }

  const items = fs.readdirSync(folderPath);
  let deletedCount = 0;

  for (const item of items) {
    const fullPath = path.join(folderPath, item);
    const stats = fs.statSync(fullPath);

    if (stats.isDirectory()) {
      // Recursively process subfolder, but do NOT delete the folder
      deletedCount += deleteFilesRecursively(fullPath);
    } else {
      // Delete only files
      fs.unlinkSync(fullPath);
      console.log(`🗑️  Deleted file: ${path.basename(fullPath)}`);
      deletedCount++;
    }
  }

  return deletedCount;
}

async function emptyFoldersMain(config) {
  console.log("\n🗑️  Empty Folders Started!\n");
  console.log(`📁 Target: ${config.ROOT_FOLDER}\n`);

  const deletedCount = deleteFilesRecursively(config.ROOT_FOLDER);

  console.log(`\n✅ EMPTY COMPLETE! ${deletedCount} files removed\n`);
}

module.exports = emptyFoldersMain;
