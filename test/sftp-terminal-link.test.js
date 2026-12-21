const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

test("terminal file browser follows a directory link but keeps its own operation path", () => {
  const list = {
    dataset: {},
    innerHTML: "",
    querySelectorAll: () => [],
    addEventListener: () => {},
  };
  const context = {
    window: {},
    document: {
      getElementById: (id) => id === "sftp-term-files" ? list : null,
      querySelectorAll: () => [],
    },
  };
  const source = fs.readFileSync(path.join(__dirname, "../app/renderer/js/sftp.js"), "utf8");
  vm.runInNewContext(source, context);
  const sftp = context.window.SFTP;
  sftp._termPath = "/home/admin";
  sftp._termItems = [{
    name: "root-link",
    isDirectory: true,
    isLink: true,
    targetPath: "/",
    linkPath: "/home/admin/root-link",
  }];

  sftp._renderTermFiles();

  assert.match(list.innerHTML, /SFTP\.termEnterPath\('%2F'\)/);
  assert.match(list.innerHTML, /data-remote-operation-path="%2Fhome%2Fadmin%2Froot-link"/);
  assert.match(list.innerHTML, /SFTP\.termDeleteItem\('%2Fhome%2Fadmin%2Froot-link',false\)/);
});

test("drop handler reads Ubuntu file URIs and all native file paths", () => {
  const context = {
    window: {},
    URL,
    api: { platform: "linux", getPathForFile: file => file.path },
  };
  const source = fs.readFileSync(path.join(__dirname, "../app/renderer/js/sftp.js"), "utf8");
  vm.runInNewContext(source, context);
  const sftp = context.window.SFTP;
  const uriDrop = { dataTransfer: { getData: () => "# files\r\nfile:///home/user/folder%20name\r\nfile:///home/user/%C3%A9.txt\r\nhttps://example.test/no" } };
  assert.deepEqual(Array.from(sftp._extractDropPaths(uriDrop)), ["/home/user/folder name", "/home/user/é.txt"]);

  const nativeDrop = { dataTransfer: {
    items: [{ kind: "file", getAsFile: () => ({ path: "/home/user/a " }) }],
    files: [{ path: "/home/user/a " }, { path: "/home/user/b" }],
  } };
  assert.deepEqual(Array.from(sftp._extractDropPaths(nativeDrop)), ["/home/user/a ", "/home/user/b"]);
});
