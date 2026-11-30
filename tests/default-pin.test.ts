import { afterEach, beforeEach, test } from "node:test";
import assert from "node:assert/strict";
import { onRequestPost } from "@/functions/api/admin/auth";
import { createMemoryKV, saveAdminPin, resolveStorageDriver, type CloudEnv } from "@/functions/_lib/clinic-store";
import { resetRateLimits } from "@/functions/_lib/rate-limit";
import { DEV_ADMIN_PIN, getAdminPin, loginAdminPortal, setAdminPin } from "@/lib/appointments";
import { createTestD1 } from "./helpers/d1";

const root = globalThis as Record<string, unknown>;
const realFetch = globalThis.fetch;
beforeEach(() => resetRateLimits());
afterEach(() => {
  delete root.window;
  globalThis.fetch = realFetch;
});

const post = (env: CloudEnv, body: object) =>
  onRequestPost({
    env,
    request: new Request("https://sulaimanpolyclinic.com/api/admin/auth", {
      method: "POST",
      body: JSON.stringify(body),
    }),
  });

function browser(hostname: string) {
  const data = new Map<string, string>();
  const storage = {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => void data.set(k, v),
    removeItem: (k: string) => void data.delete(k),
  };
  root.window = { location: { hostname }, localStorage: storage, sessionStorage: storage, dispatchEvent: () => true };
  globalThis.fetch = (async () => {
    throw new Error("offline");
  }) as typeof fetch;
}

test("server: with no PIN set, the published default opens nothing and creates no owner", async () => {
  for (const extra of [{}, { ADMIN_PIN: "" }, { ADMIN_PIN: "  " }]) {
    for (const EP_SQL of [undefined, createTestD1()]) {
      resetRateLimits();
      const env: CloudEnv = { EP_KV: createMemoryKV(), EP_SQL, ...extra };
      for (const pin of [DEV_ADMIN_PIN, "0000", "", "undefined", "null"]) {
        assert.equal((await post(env, { action: "login", pin })).status, 401);
      }
      const owner = { action: "setup_owner", pin: DEV_ADMIN_PIN, username: "owner", displayName: "O", password: "Long-enough-9-pass" };
      const res = await post(env, owner);
      assert.equal(res.status, EP_SQL ? 401 : 503);
      assert.equal(res.headers.get("Set-Cookie"), null);
    }
  }
});

test("server: a PIN that was really set still works", async () => {
  const secret: CloudEnv = { EP_KV: createMemoryKV(), ADMIN_PIN: "a-long-random-pin" };
  assert.equal((await post(secret, { action: "login", pin: "a-long-random-pin" })).status, 200);
  const saved: CloudEnv = { EP_KV: createMemoryKV() };
  await saveAdminPin("another-long-pin", resolveStorageDriver(saved)!);
  assert.equal((await post(saved, { action: "login", pin: "another-long-pin" })).status, 200);
  assert.equal((await post(saved, { action: "login", pin: DEV_ADMIN_PIN })).status, 401);
});

test("browser: offline, a deployed site has no default PIN; localhost does; a saved PIN works", async () => {
  for (const host of ["sulaimanpolyclinic.com", "sulaiman-polyclinic.pages.dev", "localhost.evil.example"]) {
    browser(host);
    assert.equal(getAdminPin(), null);
    for (const pin of [DEV_ADMIN_PIN, "null"]) assert.equal((await loginAdminPortal(pin)).ok, false, host);
  }
  setAdminPin("saved-on-device");
  assert.equal((await loginAdminPortal("saved-on-device")).ok, true);
  assert.equal((await loginAdminPortal(DEV_ADMIN_PIN)).ok, false);
  browser("localhost");
  assert.equal((await loginAdminPortal(DEV_ADMIN_PIN)).ok, true);
});
