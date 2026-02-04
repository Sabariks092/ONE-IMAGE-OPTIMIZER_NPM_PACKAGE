#!/usr/bin/env node

const renameImagesMain = require("../src/imgfolderrename");
const { loadConfig } = require("../src/utils");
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
        "║           ONE IMAGE OPTIMIZER - Rename Only           ║",
      ),
    );
    console.log(
      chalk.cyan.bold(
        "╚════════════════════════════════════════════════════════╝\n",
      ),
    );

    const config = loadConfig();
    await renameImagesMain(config);

    console.log(chalk.green.bold("✅ Renaming complete!\n"));
  } catch (error) {
    console.error(chalk.red("❌ Error:"), error.message);
    process.exit(1);
  }
}

run();
