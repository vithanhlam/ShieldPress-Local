const path = require("path");
const { spawnSync } = require("child_process");

const platform = process.platform;
if (platform !== "win32" && platform !== "linux") {
  console.error("Packaging is supported on Windows and Linux.");
  process.exit(1);
}

const script = path.join(__dirname, platform === "win32" ? "build-windows.sh" : "build-linux.sh");
const result = spawnSync("bash", [script, "--dir"], { stdio: "inherit" });
if (result.error) console.error(result.error.message);
process.exit(result.status ?? 1);
