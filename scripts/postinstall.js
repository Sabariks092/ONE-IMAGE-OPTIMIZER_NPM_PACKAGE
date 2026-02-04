#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

/**
 * Post-install script that creates config file in user's project
 */
function postInstall() {
  try {
    // Get the user's project root (2 levels up from node_modules/one-image-optimizer)
    const userProjectRoot = path.resolve(process.cwd(), "../../");
    const configFileName = "one-image-optimizer.config.js";
    const targetConfigPath = path.join(userProjectRoot, configFileName);

    // Source config template from this package
    const sourceConfigPath = path.join(__dirname, "..", configFileName);

    // Only create if it doesn't exist
    if (!fs.existsSync(targetConfigPath)) {
      fs.copyFileSync(sourceConfigPath, targetConfigPath);
      console.log("\n✅ Created: one-image-optimizer.config.js");
      console.log("📝 Please edit this file and set your ROOT_FOLDER path\n");
    } else {
      console.log(
        "\n✅ Config file already exists: one-image-optimizer.config.js\n",
      );
    }
  } catch (err) {
    console.error("⚠️  Could not create config file:", err.message);
    console.log(
      "💡 You can manually copy one-image-optimizer.config.js from node_modules/one-image-optimizer/\n",
    );
  }
}

postInstall();
