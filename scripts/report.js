const { spawnSync } = require("child_process");
const { existsSync } = require("fs");
const path = require("path");

function run(command, args) {
  return spawnSync(command, args, {
    stdio: "inherit",
    shell: true,
  });
}

function hasJava() {
  const result = spawnSync("java", ["-version"], {
    stdio: "ignore",
    shell: true,
  });

  return result.status === 0;
}

if (hasJava()) {
  const generate = run("npx", [
    "allure-commandline",
    "generate",
    "./allure-results",
    "--clean",
  ]);

  if (generate.status === 0) {
    process.exit(
      run("npx", ["allure-commandline", "open"]).status ?? 0
    );
  }
}

if (existsSync("reports/html/index.html")) {
  const reportPath = path.resolve("reports/html/index.html");
  console.log("Java/Allure CLI is unavailable.");
  console.log(`Opening Playwright HTML report: ${reportPath}`);

  const openCommand =
    process.platform === "win32"
      ? ["cmd", ["/c", "start", "", reportPath]]
      : process.platform === "darwin"
        ? ["open", [reportPath]]
        : ["xdg-open", [reportPath]];

  process.exit(run(openCommand[0], openCommand[1]).status ?? 0);
}

console.error(
  "No Java runtime found for Allure, and no Playwright HTML report is available."
);
process.exit(1);
