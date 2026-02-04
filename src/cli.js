#!/usr/bin/env node

const runAllOptimizations = require("./index");

// Run the main optimization function
runAllOptimizations().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
