#!/usr/bin/env node

const emptyFoldersMain = require("../src/emptythefolder");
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
        "║         ONE IMAGE OPTIMIZER - Empty Folders Only      ║",
      ),
    );
    console.log(
      chalk.cyan.bold(
        "╚════════════════════════════════════════════════════════╝\n",
      ),
    );

    const config = loadConfig();
    await emptyFoldersMain(config);

    console.log(chalk.green.bold("✅ Folders emptied!\n"));
  } catch (error) {
    console.error(chalk.red("❌ Error:"), error.message);
    process.exit(1);
  }
}

run();
