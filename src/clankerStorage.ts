import { openDB, type DBSchema, type IDBPDatabase } from "idb";
import { canonical, continuation, type Entry, type Launch, type Manifest, type Unit } from "./clankerMode";

export type StoredRun = Manifest & {
  closed?: boolean;
  lastExportCount?: number;
  lastExportReviewed?: number;
};
interface ClankerDB extends DBSchema {
  runs: { key: string; value: StoredRun };
  units: { key: [string, string]; value: Unit; indexes: { byRun: string } };
}
export class ClankerStore {
  private memoryRuns = new Map<string, StoredRun>();
  private memoryUnits = new Map<string, Unit>();
  constructor(private db?: IDBPDatabase<ClankerDB>) {}
  get durable() {
    return !!this.db;
  }
  async getRun(id: string) {
    return this.db ? this.db.get("runs", id) : this.memoryRuns.get(id);
  }
  async create(run: StoredRun) {
    if (this.db) await this.db.add("runs", run);
    else {
      if (this.memoryRuns.has(run.runId)) throw new Error("Run already exists.");
      this.memoryRuns.set(run.runId, run);
    }
  }
  async updateRun(
    id: string,
    update: { closed: true } | { lastExportCount: number; lastExportReviewed: number },
  ) {
    const tx = this.db?.transaction("runs", "readwrite");
    const run = tx ? await tx.store.get(id) : this.memoryRuns.get(id);
    if (!run) throw new Error("Run unavailable.");
    const next = { ...run, ...update };
    if (tx) {
      await Promise.all([tx.store.put(next), tx.done]);
    } else this.memoryRuns.set(id, next);
    return next;
  }
  async units(id: string) {
    const units = this.db
      ? await this.db.getAllFromIndex("units", "byRun", id)
      : [...this.memoryUnits.values()].filter((u) => u.runId === id);
    return units.sort((a, b) => a.seq - b.seq);
  }
  async continuation(config: Launch, queue: Entry[]): Promise<Manifest["continueFrom"]> {
    if (!config.continueFrom) return null;
    const visited = new Set([config.runId]);
    const ancestors: Unit[] = [];
    let id: string | undefined = config.continueFrom;
    while (id) {
      const source = await this.getRun(id);
      if (!source || visited.has(id) || canonical(source.filter) !== canonical(config.filter))
        throw new Error("Continuation requires an existing source chain with the same shard and scope.");
      visited.add(id);
      ancestors.push(...(await this.units(id)));
      id = source.continueFrom?.runId;
    }
    const skippedQuestionIds = continuation(queue, ancestors);
    return { runId: config.continueFrom, skippedCount: skippedQuestionIds.length, skippedQuestionIds };
  }
  // Compare and write in the same transaction. A stale render cannot replace a seal.
  async write(unit: Unit, previous?: "presented" | "submitted") {
    const key: [string, string] = [unit.runId, unit.questionId];
    const tx = this.db?.transaction("units", "readwrite");
    const old = tx ? await tx.store.get(key) : this.memoryUnits.get(JSON.stringify(key));
    if (old?.status !== previous) throw new Error("Unit changed. Reload to resume.");
    if (tx) {
      await Promise.all([tx.store.put(unit), tx.done]);
    } else this.memoryUnits.set(JSON.stringify(key), structuredClone(unit));
  }
}

export async function openClankerStore(allowMemoryOnly: boolean) {
  try {
    let blocked = false;
    const db = await new Promise<IDBPDatabase<ClankerDB>>((resolve, reject) => {
      openDB<ClankerDB>("nclex-clanker-v1", 1, {
        upgrade(db) {
          db.createObjectStore("runs", { keyPath: "runId" });
          db.createObjectStore("units", { keyPath: ["runId", "questionId"] }).createIndex("byRun", "runId");
        },
        blocked() {
          blocked = true;
          reject(new Error("Storage blocked."));
        },
      }).then((db) => {
        if (blocked) db.close();
        else resolve(db);
      }, reject);
    });
    return new ClankerStore(db);
  } catch {
    if (allowMemoryOnly) return new ClankerStore();
    throw new Error(
      "Clanker storage is unavailable. Enable browser storage or explicitly launch with allowMemoryOnly=1.",
    );
  }
}
