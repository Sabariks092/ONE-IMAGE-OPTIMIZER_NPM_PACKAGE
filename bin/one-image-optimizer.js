#!/usr/bin/env node

const runAllOptimizations = require("../src/index");

// Run the main optimization function
runAllOptimizations().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
