const assert = require("node:assert/strict");
const test = require("node:test");
const { quotePhpIniValue, phpDllNotFound, getPhpPort, vcRedistSucceeded } = require("../app/src/main/services");

test("PHP 8.3, 8.4, and 8.5 use distinct CGI ports", () => {
  assert.equal(getPhpPort("8.3"), 9083);
  assert.equal(getPhpPort("8.4"), 9084);
  assert.equal(getPhpPort("8.5"), 9085);
});

test("quotes PHP extension_dir values that contain spaces", () => {
  assert.equal(
    quotePhpIniValue("C:\\Program Files\\ShieldPress Local\\bin\\php\\8.4\\ext"),
    '"C:/Program Files/ShieldPress Local/bin/php/8.4/ext"',
  );
  assert.equal(quotePhpIniValue("/opt/shieldpress/php/8.3/ext"), "/opt/shieldpress/php/8.3/ext");
});

test("treats Visual C++ installer success, already-installed, and reboot-needed as OK", () => {
  assert.equal(vcRedistSucceeded(0), true);
  assert.equal(vcRedistSucceeded(1638), true);
  assert.equal(vcRedistSucceeded(3010), true);
  assert.equal(vcRedistSucceeded(1603), false);
});

test("Windows PHP ini keeps installed DLLs and removes Linux-only load directives", (t) => {
  const fs = require("node:fs");
  const path = require("node:path");
  const root = fs.mkdtempSync(path.join(require("node:os").tmpdir(), "shieldpress-ini-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.mkdirSync(path.join(root, "ext"));
  for (const name of ["mysqli", "pdo_mysql", "opcache"]) {
    fs.writeFileSync(path.join(root, "ext", `php_${name}.dll`), "");
  }
  const { cleanWindowsPhpIni } = require("../app/src/main/php-ini");
  const source = [
    "[PHP]", "extension=bcmath", "extension=posix", "extension=xml",
    "extension=mysqli", 'extension="php_pdo_mysql.dll"',
    "zend_extension=php_opcache.dll", 'extension="C:/Custom/php_custom.dll"',
    "memory_limit=512M",
  ].join("\n");
  assert.equal(cleanWindowsPhpIni(source, root), [
    "[PHP]", "extension=mysqli", 'extension="php_pdo_mysql.dll"',
    "zend_extension=php_opcache.dll", 'extension="C:/Custom/php_custom.dll"',
    "memory_limit=512M",
  ].join("\n"));
});

test("Linux PHP ini keeps shared objects and ignores Windows-only or built-in modules", (t) => {
  const fs = require("node:fs");
  const path = require("node:path");
  const root = fs.mkdtempSync(path.join(require("node:os").tmpdir(), "shieldpress-linux-ini-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.mkdirSync(path.join(root, "ext"));
  for (const name of ["mysqli.so", "pdo_mysql.so", "php_ffi.dll", "openssl.so"]) {
    fs.writeFileSync(path.join(root, "ext", name), "");
  }
  fs.writeFileSync(path.join(root, ".shieldpress-php-builtins"), "openssl\n");
  const { cleanLinuxPhpIni } = require("../app/src/main/php-ini");
  const ini = "extension=mysqli\nextension=php_pdo_mysql.dll\nextension=ffi\nextension=openssl\nmemory_limit=512M\n";
  assert.equal(cleanLinuxPhpIni(ini, root), "extension=mysqli\nextension=pdo_mysql.so\nmemory_limit=512M\n");
});
