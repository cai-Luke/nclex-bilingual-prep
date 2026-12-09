import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { access, mkdir, mkdtemp, readFile, readdir, realpath, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";
import { withTemporaryWorktree } from "../visual-parity-baseline";

type Helper = typeof withTemporaryWorktree;
const originalCwd = process.cwd();
const dependencies = resolve("node_modules");
const gitBinary = execFileSync("which", ["git"], { encoding: "utf8" }).trim();
const git = (...args: string[]) => execFileSync(gitBinary, args, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();

// Execute the exact retained function and its exact execGit wrapper in a
// disposable repository. No old cleanup call can reach the shared Git dir.
async function retainedHelper(path: string): Promise<Helper> {
  const source = await readFile(path, "utf8");
  const helper = source.slice(source.indexOf("export const withTemporaryWorktree ="), source.indexOf("export const renderStateAtRef ="));
  const exec = source.slice(source.indexOf("const execGit ="), source.indexOf("const questionMeta ="));
  assert.ok(helper.startsWith("export const withTemporaryWorktree ="));
  const js = ts.transpileModule(`import {execFileSync} from 'node:child_process';
    import {mkdtemp,symlink,rm} from 'node:fs/promises';
    import {tmpdir} from 'node:os'; import {join,resolve} from 'node:path';
    ${exec}\n${helper}`, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext } }).outputText;
  return (await import(`data:text/javascript;base64,${Buffer.from(js).toString("base64")}`)).withTemporaryWorktree;
}

async function fixture<T>(run: (root: string, sha: string) => Promise<T>): Promise<T> {
  const root = await realpath(await mkdtemp(join(tmpdir(), "parity-isolation-fixture-")));
  const savedTmp = process.env.TMPDIR;
  const savedPath = process.env.PATH;
  try {
    await mkdir(join(root, "repo"));
    await mkdir(join(root, "temporary"));
    process.chdir(join(root, "repo"));
    git("init");
    git("config", "--local", "user.name", "Visual Parity Fixture");
    git("config", "--local", "user.email", "visual-parity-fixture@example.invalid");
    git("config", "--local", "commit.gpgsign", "false");
    await writeFile("marker", "requested commit\n");
    git("add", "marker"); git("commit", "-m", "fixture first commit");
    const sha = git("rev-parse", "HEAD");
    await writeFile("marker", "later commit\n"); git("commit", "-am", "fixture second commit");
    assert.notEqual(git("rev-parse", "HEAD"), sha);
    assert.equal(await realpath(resolve(git("rev-parse", "--git-common-dir"))), await realpath(join(root, "repo/.git")));
    await symlink(dependencies, resolve("node_modules"), "dir");
    git("worktree", "add", "--detach", join(root, "active"), sha);
    git("worktree", "add", "--detach", join(root, "stale"), sha);
    await rm(join(root, "stale"), { recursive: true }); // Own fixture creates prunable administrative entry.
    process.env.TMPDIR = join(root, "temporary");
    return await run(root, sha);
  } finally {
    process.chdir(originalCwd);
    if (savedTmp === undefined) delete process.env.TMPDIR; else process.env.TMPDIR = savedTmp;
    if (savedPath === undefined) delete process.env.PATH; else process.env.PATH = savedPath;
    // Discard only this independently initialized fixture, never Project Shrimp
    // registrations or the dependency symlink's target.
    await rm(root, { recursive: true, force: true });
    await access(join(dependencies, ".bin/tsx"));
  }
}

async function preservationCases(helper: Helper) {
  const failures: unknown[] = [];
  for (const throws of [false, true]) {
    await fixture(async (root, sha) => {
      const before = git("worktree", "list", "--porcelain");
      const callbackError = new Error("original callback failure");
      const value = { exact: "callback result" };
      let tempPath = "";
      let returned: unknown;
      let caught: unknown;
      try {
        returned = await helper(sha, async worktree => {
          tempPath = worktree;
          assert.equal(git("-C", worktree, "rev-parse", "HEAD"), sha);
          assert.equal(await readFile(join(worktree, "marker"), "utf8"), "requested commit\n");
          await assert.rejects(access(join(worktree, "node_modules")));
          assert.equal(await realpath(join(dirname(worktree), "node_modules")), await realpath(dependencies));
          // tsx's IPC socket has a Unix path-length limit; its own temporary
          // socket need not live inside this deliberately nested fixture.
          execFileSync(join(dirname(worktree), "node_modules/.bin/tsx"), ["-e", "console.log('dependency resolved')"], { cwd: worktree, env: { ...process.env, TMPDIR: dirname(root) } });
          if (throws) throw callbackError;
          return value;
        });
      } catch (error) { caught = error; }
      if (throws) assert.equal(caught, callbackError); else { assert.equal(caught, undefined); assert.equal(returned, value); }
      assert.ok(tempPath.startsWith(join(root, "temporary") + "/"));
      await assert.rejects(access(dirname(tempPath)));
      try {
        assert.equal(git("worktree", "list", "--porcelain"), before, `unrelated active/prunable registrations must survive ${throws ? "throwing" : "successful"} callback`);
        console.log(`PASS preservation: ${throws ? "callback failure" : "callback success"}, exact ref, dependencies, targeted disposal`);
      } catch (error) { failures.push(error); console.error(String(error)); }
    });
  }
  assert.equal(failures.length, 0, `${failures.length} collateral-prune preservation failures`);
}

async function installGitShim(root: string, mode: "remove" | "partial-add") {
  const bin = join(root, "bin"); await mkdir(bin);
  const log = join(root, "commands.jsonl");
  const script = `#!${process.execPath}\nconst fs=require('node:fs');const cp=require('node:child_process');
const args=process.argv.slice(2); fs.appendFileSync(${JSON.stringify(log)},JSON.stringify(args)+'\\n');
if(args[0]==='worktree' && args[1]==='remove' && ${JSON.stringify(mode)}==='remove'){console.error('controlled targeted-removal failure');process.exit(43);}
const child=cp.spawnSync(${JSON.stringify(gitBinary)},args,{stdio:'inherit'});
if(child.status===0 && args[0]==='worktree' && args[1]==='add' && ${JSON.stringify(mode)}==='partial-add'){console.error('controlled failure after registration');process.exit(44);}
process.exit(child.status===null?45:child.status);\n`;
  await writeFile(join(bin, "git"), script, { mode: 0o755 });
  process.env.PATH = `${bin}:${process.env.PATH}`;
  return log;
}

export async function runWorktreeIsolationTests() {
  await preservationCases(withTemporaryWorktree);
  for (const throws of [false, true]) await fixture(async (root, sha) => {
    const log = await installGitShim(root, "remove");
    const callbackError = new Error("callback and cleanup both fail");
    let temp = "";
    await assert.rejects(withTemporaryWorktree(sha, async path => {
      temp = path; if (throws) throw callbackError; return "value must not escape failed cleanup";
    }), error => {
      assert.ok(error instanceof Error);
      assert.ok(error.message.includes(temp));
      if (throws) { assert.ok(error instanceof AggregateError); assert.equal(error.errors[0], callbackError); assert.ok(error.errors[1].cause); }
      else assert.ok(error.cause);
      return true;
    });
    await access(join(temp, "marker"));
    await access(join(dirname(temp), "node_modules"));
    assert.ok(git("worktree", "list", "--porcelain").includes(`worktree ${temp}`));
    const commands = (await readFile(log, "utf8")).trim().split("\n").map(line => JSON.parse(line) as string[]);
    assert.equal(commands.filter(a => a[0] === "worktree" && a[1] === "remove").length, 1);
    assert.ok(commands.every(a => !a.includes("prune") && !a.includes("--force")));
    console.log(`PASS targeted-removal failure retained for diagnosis; callback failure=${throws}`);
  });
  await fixture(async (root, sha) => {
    const before = git("worktree", "list", "--porcelain");
    const log = await installGitShim(root, "partial-add");
    let called = false;
    await assert.rejects(withTemporaryWorktree(sha, async () => { called = true; }), /controlled failure after registration/);
    assert.equal(called, false);
    assert.equal(git("worktree", "list", "--porcelain"), before);
    assert.deepEqual(await readdir(join(root, "temporary")), []);
    const commands = await readFile(log, "utf8"); assert.ok(commands.includes('"remove"')); assert.ok(!commands.includes('"prune"'));
    console.log("PASS partial creation failure: own registration removed, original error retained");
  });
  await fixture(async (root) => {
    const before = git("worktree", "list", "--porcelain");
    let called = false;
    await assert.rejects(withTemporaryWorktree("invalid-fixture-ref", async () => { called = true; }), /invalid-fixture-ref/);
    assert.equal(called, false); assert.equal(git("worktree", "list", "--porcelain"), before);
    assert.deepEqual(await readdir(join(root, "temporary")), []);
    console.log("PASS failed creation without registration: empty temporary root disposed");
  });
  console.log("worktree-isolation regressions passed (6 disposable repositories)");
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (process.argv[2] === "--retained-source") {
    assert.ok(process.argv[3]); await preservationCases(await retainedHelper(resolve(process.argv[3])));
  } else {
    assert.equal(process.argv.length, 2); await runWorktreeIsolationTests();
  }
}
