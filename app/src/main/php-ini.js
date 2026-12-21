const fs = require("fs");
const path = require("path");

// Keep configuration values and custom paths while reconciling standard
// extension directives with the platform-specific runtime files.
function cleanPhpIni(ini, phpDir, windows) {
  const newline = ini.includes("\r\n") ? "\r\n" : "\n";
  const builtinsFile = path.join(phpDir, ".shieldpress-php-builtins");
  const builtins = !windows && fs.existsSync(builtinsFile)
    ? new Set(fs.readFileSync(builtinsFile, "utf8").toLowerCase().split(/\s+/))
    : new Set();
  return ini.split(/\r?\n/).flatMap((line) => {
    const match = line.match(/^\s*((?:zend_)?extension)\s*=\s*["']?(php_)?([a-z0-9_]+)(\.dll|\.so)?["']?\s*(?:;.*)?$/i);
    if (!match) {
      const custom = line.match(/^\s*(?:zend_)?extension\s*=\s*["']?[^;]+?(\.dll|\.so)["']?\s*(?:;.*)?$/i);
      if (custom && custom[1].toLowerCase() !== (windows ? ".dll" : ".so")) return [];
      return [line];
    }
    const [, directive, prefix, rawName, suffix] = match;
    const name = rawName.toLowerCase();
    if (builtins.has(name)) return [];
    const candidates = windows ? [`php_${name}.dll`, `${name}.dll`] : [`${name}.so`];
    const installed = candidates.find(file => fs.existsSync(path.join(phpDir, "ext", file)));
    if (!installed) return [];
    if ((!windows && prefix) || (suffix && suffix.toLowerCase() !== (windows ? ".dll" : ".so"))) {
      return [`${directive}=${installed}`];
    }
    return [line];
  }).join(newline);
}

function cleanWindowsPhpIni(ini, phpDir) {
  return cleanPhpIni(ini, phpDir, true);
}

function cleanLinuxPhpIni(ini, phpDir) {
  return cleanPhpIni(ini, phpDir, false);
}

module.exports = { cleanWindowsPhpIni, cleanLinuxPhpIni };
