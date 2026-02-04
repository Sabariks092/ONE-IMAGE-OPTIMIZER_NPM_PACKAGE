#!/usr/bin/env node

const compressImageMain = require("../imagescompress");
const { loadConfig } = require("../utils");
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
        "║           ONE IMAGE OPTIMIZER - Compress Only         ║",
      ),
    );
    console.log(
      chalk.cyan.bold(
        "╚════════════════════════════════════════════════════════╝\n",
      ),
    );

    const config = loadConfig();
    await compressImageMain(config);

    console.log(chalk.green.bold("✅ Compression complete!\n"));
  } catch (error) {
    console.error(chalk.red("❌ Error:"), error.message);
    process.exit(1);
  }
}

run();
