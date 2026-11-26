const assert = require("node:assert/strict");
const test = require("node:test");

global.STATE ||= { logBuffer: [], mainWindow: null };
global.CONST ||= { DATA_DIR: "/tmp/shieldpress-test-data" };

const sftp = require("../app/src/main/sftp");
const sessionManager = require("../app/src/main/session-manager");

test("a closed remote window session is never reconnected", async () => {
  const id = "terminal:missing-conn:00000000-0000-0000-0000-000000000000";
  assert.deepEqual(await sftp.__test.ensureConnected(id), { success: false, message: "Not connected" });
  const result = await sftp.reconnectSession(id);
  assert.equal(result.success, false);
  assert.equal(result.code, "SESSION_CLOSED");
});

test("an open window session reconnects through one shared attempt", async () => {
  const session = sessionManager.create({ kind: "terminal", connectionId: "missing-conn" });
  try {
    const first = sftp.__test.reconnectSessionShared(session.id);
    const second = sftp.__test.reconnectSessionShared(session.id);
    assert.equal(first, second);
    const result = await first;
    // The saved connection does not exist in the test data dir, but the
    // attempt itself must run instead of short-circuiting as "Not connected".
    assert.equal(result.success, false);
    assert.notEqual(result.message, "Not connected");
    const viaEnsure = await sftp.__test.ensureConnected(session.id);
    assert.notEqual(viaEnsure.message, "Not connected");
  } finally {
    sessionManager.remove(session.id);
  }
});
