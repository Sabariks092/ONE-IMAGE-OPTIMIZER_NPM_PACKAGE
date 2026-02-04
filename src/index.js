const compressImageMain = require("./imagescompress");
const renameImagesInSubfolders = require("./imgfolderrename");
const convertImageToWebpMain = require("./webpconverter");
const { loadConfig, getConfirmation, displayWarning } = require("./utils");
const chalk = require("chalk");

/**
 * Main function that runs all optimization scripts in sequence
 */
async function runAllOptimizations() {
  try {
    console.log(
      chalk.cyan.bold(
        "\n╔════════════════════════════════════════════════════════╗",
      ),
    );
    console.log(
      chalk.cyan.bold(
        "║        ONE IMAGE OPTIMIZER - Full Optimization        ║",
      ),
    );
    console.log(
      chalk.cyan.bold(
        "╚════════════════════════════════════════════════════════╝\n",
      ),
    );

    // Load configuration
    const config = loadConfig();

    console.log(chalk.green(`✅ Config loaded successfully`));
    console.log(chalk.white(`📁 Root Folder: ${config.ROOT_FOLDER}\n`));

    // Display warning and get confirmation
    displayWarning();

    const confirmed = await getConfirmation(
      "Do you want to proceed with the optimization?",
    );

    if (!confirmed) {
      console.log(chalk.yellow("\n❌ Operation cancelled by user.\n"));
      process.exit(0);
    }

    console.log(chalk.green("\n✅ Starting optimization process...\n"));
    console.log(chalk.cyan("═".repeat(60)));

    // Step 1: Compress images > 1MB
    console.log(chalk.blue.bold("\n📦 STEP 1/3: Compressing large images..."));
    console.log(chalk.cyan("═".repeat(60)));
    await compressImageMain(config);

    // Step 2: Rename images based on folder names
    console.log(chalk.blue.bold("\n🏷️  STEP 2/3: Renaming images..."));
    console.log(chalk.cyan("═".repeat(60)));
    await renameImagesInSubfolders(config);

    // Step 3: Convert all to WebP
    console.log(chalk.blue.bold("\n🔄 STEP 3/3: Converting to WebP..."));
    console.log(chalk.cyan("═".repeat(60)));
    await convertImageToWebpMain(config);

    // Success message
    console.log(chalk.cyan("═".repeat(60)));
    console.log(chalk.green.bold("\n🎉 ALL OPTIMIZATIONS COMPLETE! 🎉\n"));
    console.log(chalk.white("Your images have been:"));
    console.log(chalk.white("  ✅ Compressed (if > 1MB)"));
    console.log(chalk.white("  ✅ Renamed based on folder names"));
    console.log(chalk.white("  ✅ Converted to WebP format\n"));
  } catch (error) {
    console.error(chalk.red("\n❌ Error during optimization:"), error.message);
    process.exit(1);
  }
}

module.exports = runAllOptimizations;
