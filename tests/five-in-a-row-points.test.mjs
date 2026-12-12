import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import test from "node:test";
import vm from "node:vm";
import {processAnswerFragment, validateAnswerPrefix} from "../five-in-a-row-points.mjs";

function loadWalletApi() {
  const values = new Map();
  const localStorage = {
    getItem(key) { return values.has(key) ? values.get(key) : null; },
    setItem(key, value) { values.set(key, String(value)); },
    removeItem(key) { values.delete(key); },
  };
  const listeners = new Map();
  const window = {
    addEventListener(type, callback) { listeners.set(type, callback); },
    dispatchEvent() { return true; },
  };
  window.top = window;
  const document = {
    currentScript: {src: "http://127.0.0.1:8765/gis-points.js?v=10"},
    documentElement: {dataset: {gisPointsMode: "wallet-only"}},
    readyState: "loading",
    addEventListener() {},
  };
  const context = {
    document,
    window,
    localStorage,
    navigator: {},
    location: {hostname: "127.0.0.1", pathname: "/five-in-a-row-points.html"},
    Event: class Event { constructor(type) { this.type = type; } },
    queueMicrotask,
    URL,
    Intl,
    console,
  };
  const source = readFileSync(new URL("../gis-points.js", import.meta.url), "utf8");
  vm.runInNewContext(source, context, {filename: "gis-points.js"});
  return {wallet: window.FreshPoints, values};
}

test("only the exact ordered puzzle-answer prefix is accepted", () => {
  assert.deepEqual(validateAnswerPrefix("#answers=H6%2CC7%2CH6"), [
    {id: "finish-the-row", answer: "H6", points: 5, title: "One more stone"},
    {id: "climb-the-file", answer: "C7", points: 10, title: "Down the file"},
    {id: "close-the-gate", answer: "H6", points: 15, title: "Close the gate"},
  ]);
  for (const invalid of [
    "",
    "#answers=",
    "#answers=C7%2CH6",
    "#answers=H6%2CH6",
    "#answers=H6%2CC7%2CE5",
    "#answers=H6%2CC7%2CH6%2CE8%2CE5%2CE5%2CH6",
    "#answers=H6%2CC7&points=999",
    "#answers=H6&answers=C7",
  ]) assert.equal(validateAnswerPrefix(invalid), null, invalid);
});

test("invalid requests make no wallet calls; valid awards use fixed amounts and stable claims", async () => {
  const {wallet, values} = loadWalletApi();
  let calls = 0;
  const observedWallet = {
    hasClaim(...args) { calls += 1; return wallet.hasClaim(...args); },
    earn(...args) { calls += 1; return wallet.earn(...args); },
  };

  const invalid = await processAnswerFragment("#answers=C7%2CH6", observedWallet);
  assert.equal(invalid.kind, "invalid");
  assert.equal(calls, 0);
  assert.equal(wallet.balance(), 0);

  const completed = await processAnswerFragment("#answers=H6%2CC7%2CH6%2CE8%2CE5%2CE5", wallet);
  assert.equal(completed.kind, "credited");
  assert.equal(completed.earnedCount, 6);
  assert.equal(completed.earnedPoints, 120);
  assert.equal(wallet.balance(), 120);

  const state = JSON.parse(values.get(wallet.key));
  assert.deepEqual(state.claims, [
    "five-in-a-row/puzzle:finish-the-row",
    "five-in-a-row/puzzle:climb-the-file",
    "five-in-a-row/puzzle:close-the-gate",
    "five-in-a-row/puzzle:hold-the-file",
    "five-in-a-row/puzzle:crossroads",
    "five-in-a-row/puzzle:four-corners",
  ]);
  assert.deepEqual(state.recent.map(entry => entry.amount), [40, 30, 20, 15, 10, 5]);
  assert.equal(state.subjectTotals["five-in-a-row"].earned, 120);
  assert.equal(state.recent[0].label, "Five in a Row · Four open doors");

  const replay = await processAnswerFragment("#answers=H6%2CC7%2CH6%2CE8%2CE5%2CE5", wallet);
  assert.equal(replay.kind, "already");
  assert.equal(replay.alreadyCount, 6);
  assert.equal(replay.alreadyPoints, 120);
  assert.equal(wallet.balance(), 120);

  const repeatedCoordinate = await processAnswerFragment("#answers=H6%2CC7%2CH6%2CE8%2CE5%2CE5%2CH6", wallet);
  assert.equal(repeatedCoordinate.kind, "invalid");
  assert.equal(wallet.balance(), 120);
});
