#!/usr/bin/env node

const convertImageToWebpMain = require("../src/webpconverter");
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
        "║            ONE IMAGE OPTIMIZER - WebP Only            ║",
      ),
    );
    console.log(
      chalk.cyan.bold(
        "╚════════════════════════════════════════════════════════╝\n",
      ),
    );

    const config = loadConfig();
    await convertImageToWebpMain(config);

    console.log(chalk.green.bold("✅ WebP conversion complete!\n"));
  } catch (error) {
    console.error(chalk.red("❌ Error:"), error.message);
    process.exit(1);
  }
}

run();
