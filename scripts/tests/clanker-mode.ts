import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import "fake-indexeddb/auto";
import { questionFingerprint } from "../../src/completedMemory";
import type { QuestionRecord } from "../../src/types";
import {
  type Manifest,
  canonical,
  continuation,
  matchKey,
  matches,
  norm,
  parseLaunch,
  presented,
  questionContentHash,
  queueHash,
  quoteValid,
  resume,
  shardQueue,
} from "../../src/clankerMode";
import { openClankerStore } from "../../src/clankerStorage";
import { baselinePart, typedBaselineCase } from "./typed-baseline-fixture";

// Exercise the actual pre-React entry, including when browser storage is denied.
const html = readFileSync(new URL("../../index.html", import.meta.url), "utf8");
const startup = html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
assert(startup, "inline theme bootstrap missing");
for (const [search, clanker] of [
  ["", false], ["?dev=1", false], ["?clanker=1", false], ["?dev=1&clanker=0", false],
  ["?dev=1&clanker=1", true], ["?clanker=%31&dev=1", true], ["?dev=0&dev=1&clanker=1", true],
] as const) {
  for (const denied of [false, true]) {
    const dataset: Record<string, string> = {};
    const reads: string[] = [];
    runInNewContext(startup, {
      URLSearchParams, location: { search }, document: { documentElement: { dataset } },
      localStorage: { getItem(key: string) {
        reads.push(key);
        if (denied) throw new Error("Storage denied");
        return JSON.stringify({ themeMode: "dark" });
      } },
    });
    assert.equal(dataset.clanker === "1", clanker);
    assert.equal(dataset.theme, clanker ? "light" : denied ? undefined : "dark");
    assert.deepEqual(reads, clanker ? [] : ["nclex-settings"]);
  }
}

const q = typedBaselineCase();
for (const mutate of [
  (copy: typeof q) => {
    copy.rationale.correct.en += " revised";
  },
  (copy: typeof q) => {
    copy.rationale.correct.zh += "中文";
  },
  (copy: typeof q) => {
    copy.topic += " revision";
  },
]) {
  const copy = structuredClone(q);
  mutate(copy);
  assert.notEqual(questionContentHash(q), questionContentHash(copy));
  assert.equal(questionFingerprint(q), questionFingerprint(copy));
}
const record = (question: QuestionRecord["question"]): QuestionRecord => ({
  question,
  sourceLabel: "fixture",
  sourceKind: "bundled",
});
const all = { scope: "all", shard: 1, of: 1 } as const;
const records = [record(q), ...Array.from({ length: 32 }, (_, i) => record(baselinePart("fixture-" + i)))];
const queue = shardQueue(records, all);
assert.deepEqual(shardQueue([...records].reverse(), all), queue);
assert.equal(shardQueue(records, { ...all, scope: "standalone" }).length, records.length - 1);
assert.equal(shardQueue(records, { ...all, scope: "case_study" }).length, 1);
assert.notEqual(queueHash(queue), queueHash([...queue].reverse()));
assert.notEqual(queueHash(queue), queueHash(queue.map((e) => ({ ...e, contentHash: "changed" }))));
assert.equal(canonical({ b: undefined, c: { z: 2, a: [" x "] } }), '{"c":{"a":[" x "],"z":2}}');
const full = new Set<string>();
for (let shard = 1; shard <= 5; shard++) {
  const filter = { ...all, shard, of: 5 };
  const ids = shardQueue(records, filter).map((e) => e.question.id);
  const newRecords = [record(baselinePart("new")), ...records.slice(1)];
  assert.deepEqual(
    shardQueue(newRecords, filter)
      .map((e) => e.question.id)
      .filter((id) => id !== "new"),
    ids.filter((id) => id !== q.id),
  );
  for (const id of ids) {
    assert(!full.has(id));
    full.add(id);
  }
}
assert.equal(full.size, records.length);
const url = "dev=1&clanker=1&agent=test&family=unknown&run=abc";
assert.deepEqual(parseLaunch(url).filter, all);
assert.equal(parseLaunch(url + "&campaign=&model=&env=").campaignId, "unknown");
assert(!parseLaunch(url).allowMemoryOnly);
assert(parseLaunch(url + "&allowMemoryOnly=1").allowMemoryOnly);
for (const family of ["anthropic", "openai", "google", "meta", "xai", "other", "unknown"])
  assert.equal(parseLaunch(url.replace("unknown", family)).provenance.family, family);
for (const key of ["dev", "clanker", "run", "family", "agent"]) {
  const p = new URLSearchParams(url);
  p.delete(key);
  assert.throws(() => parseLaunch(p.toString()));
  p.set(key, "!");
  assert.throws(() => parseLaunch(p.toString()));
}
for (const param of [
  "bank=x",
  "type=x",
  "offset=4",
  "limit=2",
  "unrelated=1",
  "dev=1",
  "run=other",
  "scope=noncase",
  "lang=zh",
  "shard=0",
  "shard=-1",
  "shard=2",
  "shard=1.2",
  "of=0",
  "of=65",
  "of=NaN",
  "allowMemoryOnly=0",
  "continueFrom=",
  "continueFrom=abc",
  "continueFrom=a/b",
  "model=x/y",
  "env=!",
  "campaign=abc/",
  "env=" + "x".repeat(81),
])
  assert.throws(() => parseLaunch(url + "&" + param), param);
assert.throws(() => parseLaunch(url.replace("abc", "a".repeat(81))));
assert.throws(() => parseLaunch(url.replace("test", "a".repeat(41))));
const units = queue.slice(0, 4).map((e) => presented("run", e, "2026-01-01T00:00:00.000Z"));
units[0].status = "reviewed";
units[1].status = "skipped";
units[2].status = "submitted";
assert.equal(resume(queue, units, [])?.seq, 3);
assert.equal(resume(queue, units.slice(0, 2), [])?.seq, 3);
assert.equal(resume(queue.slice(0, 2), units.slice(0, 2), []), undefined);
assert.deepEqual(
  continuation(queue, [...units.slice(0, 1), ...units.slice(1)]),
  queue.slice(0, 2).map((e) => e.question.id),
);
assert.deepEqual(continuation(queue, [units[1], { ...units[0], contentHash: "older" }]), [
  units[1].questionId,
]);
assert.equal(resume(queue, [], continuation(queue, units))?.seq, 3);
assert.equal(norm("　Ａ\t中\r\n　文 "), "A 中 文");
assert.equal(matchKey(" 数　值 12 "), "数值12");
assert(matches("数 值 12", "数值12"));
assert(!matches("ABC", "abc"));
assert(!quoteValid("。甲，乙！"));
assert(quoteValid("。甲，乙丙"));
assert(quoteValid("𠮷".repeat(300)));
assert(!quoteValid("𠮷".repeat(301)));
const store = await openClankerStore(false);
const u = presented("test", queue[0], new Date().toISOString());
await store.write(u);
await store.write({ ...u, status: "submitted" }, "presented");
await assert.rejects(store.write({ ...u, status: "skipped" }, "presented"));
assert.equal((await store.units("test"))[0].status, "submitted");
const config = parseLaunch(url);
const manifest: Manifest = {
  recordType: "run_manifest",
  schema: "shrimp-clanker-r4",
  queueAlgoVersion: "clanker-queue-r4",
  runId: "ancestor",
  campaignId: "fixture",
  provenance: config.provenance,
  filter: all,
  languageMode: "always",
  build: { status: "unverified_dev", buildId: null, builtAt: null },
  runtimeAtStart: { viewport: { width: 800, height: 600, devicePixelRatio: 1 }, userAgent: "fixture" },
  expectedUnits: queue.length,
  expectedScoredLeaves: queue.reduce(
    (sum, e) => sum + (e.question.itemType === "case_study" ? e.question.caseStudy.questions.length : 1),
    0,
  ),
  queueHash: queueHash(queue),
  startedAt: u.firstPresentedAt,
  continueFrom: null,
};
await store.create(manifest);
await store.create({
  ...manifest,
  runId: "parent",
  continueFrom: { runId: "ancestor", skippedQuestionIds: [u.questionId], skippedCount: 1 },
});
for (const [entry, id] of [
  [queue[0], "ancestor"],
  [queue[1], "parent"],
] as const) {
  const initial = presented(id, entry, u.firstPresentedAt);
  await store.write(initial);
  await store.write({ ...initial, status: "skipped", note: "Unreadable fixture" }, "presented");
}
const relaunch = { ...config, continueFrom: "parent" };
assert.deepEqual(
  (await store.continuation(relaunch, queue))?.skippedQuestionIds,
  queue.slice(0, 2).map((e) => e.question.id),
);
assert.deepEqual(
  (
    await store.continuation(
      relaunch,
      queue.map((e) => (e.seq === 1 ? { ...e, contentHash: "new" } : e)),
    )
  )?.skippedQuestionIds,
  [queue[1].question.id],
);
await assert.rejects(store.continuation({ ...relaunch, filter: { ...all, of: 2 } }, queue));
await assert.rejects(store.continuation({ ...relaunch, continueFrom: "absent" }, queue));
const originalDb = Object.getOwnPropertyDescriptor(globalThis, "indexedDB")!;
try {
  Object.defineProperty(globalThis, "indexedDB", { configurable: true, value: undefined });
  await assert.rejects(openClankerStore(false));
  assert.equal((await openClankerStore(true)).durable, false);
} finally {
  Object.defineProperty(globalThis, "indexedDB", originalDb);
}
console.log(
  "Clanker identity, shards, URL contract, resume, continuation, matching and stale-write checks passed.",
);
