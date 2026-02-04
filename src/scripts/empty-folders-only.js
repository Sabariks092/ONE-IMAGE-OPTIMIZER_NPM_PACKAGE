#!/usr/bin/env node

const emptyFoldersMain = require("../emptythefolder");
const { loadConfig, getConfirmation } = require("../utils");
const chalk = require("chalk");

async function run() {
  try {
    console.log(
      chalk.cyan.bold(
        "\n╔════════════════════════════════════════════════════════╗",
      ),
    );
    console.log(
      chalk.cyan.bold(
        "║         ONE IMAGE OPTIMIZER - Empty Folders           ║",
      ),
    );
    console.log(
      chalk.cyan.bold(
        "╚════════════════════════════════════════════════════════╝\n",
      ),
    );

    const config = loadConfig();

    console.log(
      chalk.red.bold(
        "⚠️  WARNING: This will DELETE ALL FILES in the target folder!",
      ),
    );
    console.log(chalk.white(`📁 Target: ${config.ROOT_FOLDER}\n`));

    const confirmed = await getConfirmation(
      "Are you sure you want to delete all files?",
    );

    if (!confirmed) {
      console.log(chalk.yellow("\n❌ Operation cancelled.\n"));
      process.exit(0);
    }

    await emptyFoldersMain(config);

    console.log(chalk.green.bold("✅ Empty folders complete!\n"));
  } catch (error) {
    console.error(chalk.red("❌ Error:"), error.message);
    process.exit(1);
  }
}

run();
