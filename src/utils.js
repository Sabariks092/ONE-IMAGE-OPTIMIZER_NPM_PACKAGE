const fs = require("fs");
const path = require("path");

/**
 * Load user's config file
 */
function loadConfig() {
  try {
    // Look for config in user's project root
    const configPath = path.join(
      process.cwd(),
      "one-image-optimizer.config.js",
    );

    if (!fs.existsSync(configPath)) {
      console.error("❌ Config file not found: one-image-optimizer.config.js");
      console.log(
        "💡 Please create this file in your project root or run npm install again\n",
      );
      process.exit(1);
    }

    const config = require(configPath);

    // Validate ROOT_FOLDER
    if (!config.ROOT_FOLDER) {
      console.error("❌ ROOT_FOLDER not set in config file");
      console.log(
        "💡 Please edit one-image-optimizer.config.js and set your ROOT_FOLDER path\n",
      );
      process.exit(1);
    }

    // Resolve relative paths
    const rootFolder = path.resolve(process.cwd(), config.ROOT_FOLDER);

    if (!fs.existsSync(rootFolder)) {
      console.error(`❌ ROOT_FOLDER does not exist: ${rootFolder}`);
      console.log(
        "💡 Please check the path in one-image-optimizer.config.js\n",
      );
      process.exit(1);
    }

    return {
      ...config,
      ROOT_FOLDER: rootFolder,
    };
  } catch (err) {
    console.error("❌ Error loading config:", err.message);
    process.exit(1);
  }
}

/**
 * Get confirmation from user
 */
async function getConfirmation(message) {
  const inquirer = require("inquirer");

  const { confirm } = await inquirer.prompt([
    {
      type: "confirm",
      name: "confirm",
      message: message,
      default: false,
    },
  ]);

  return confirm;
}

/**
 * Display warning message
 */
function displayWarning() {
  const chalk = require("chalk");

  console.log("\n" + chalk.yellow.bold("⚠️  WARNING ⚠️"));
  console.log(chalk.yellow("═".repeat(60)));
  console.log(chalk.white("By running this command:"));
  console.log(chalk.red("  • Folder names and filenames will be changed"));
  console.log(chalk.red("  • Image formats will be converted to WebP"));
  console.log(chalk.red("  • Images larger than 1MB will be compressed"));
  console.log(chalk.red("  • Original files will be DELETED after conversion"));
  console.log(chalk.yellow("═".repeat(60)));
  console.log(chalk.white("This action cannot be undone!\n"));
}

module.exports = {
  loadConfig,
  getConfirmation,
  displayWarning,
};
