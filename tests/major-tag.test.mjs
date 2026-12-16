import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { parse } from "yaml";

test("published releases advance only their own major tag and never overwrite a concurrent update", (t) => {
  const workflow = parse(
    readFileSync(new URL("../.github/workflows/major-tag.yml", import.meta.url), "utf8"),
  );
  const job = workflow.jobs.advance;
  assert.deepEqual(workflow.on.release.types, ["published"]);
  assert.equal(job.if, "github.event.release.prerelease == false");
  const cwd = mkdtempSync(join(tmpdir(), "major-tag-"));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  const git = (...args) => execFileSync("git", args, { cwd, encoding: "utf8" }).trim();
  git("init", "-q", "-b", "main");
  git("config", "user.name", "Release Test");
  git("config", "user.email", "release@example.org");
  git("config", "commit.gpgsign", "false");
  git("init", "-q", "--bare", "remote.git");
  git("remote", "add", "origin", join(cwd, "remote.git"));
  const release = (version, sha, success = true) => {
    const result = spawnSync("bash", ["-eo", "pipefail", "-c", job.steps.at(-1).run], {
      cwd,
      encoding: "utf8",
      env: { ...process.env, VERSION: version, RELEASE_SHA: sha },
    });
    assert.equal(result.status === 0, success, result.stdout + result.stderr);
  };
  const remote = (tag) => git("ls-remote", "origin", `refs/tags/${tag}`).split("\t")[0];
  git("commit", "-qm", "first", "--allow-empty");
  const first = git("rev-parse", "HEAD");
  git("tag", "-a", "v1.9.0", "-m", "first");
  release("v1.9.0", first);
  assert.equal(remote("v1"), first);
  git("fetch", "-q", "--tags", "origin");
  git("commit", "-qm", "second", "--allow-empty");
  const second = git("rev-parse", "HEAD");
  git("tag", "v1.10.0");
  release("v1.10.0", first, false);
  release("v1.10.0", second);
  assert.equal(remote("v1"), second);
  git("tag", "v1.11.0", first);
  git("commit", "-qm", "third", "--allow-empty");
  const third = git("rev-parse", "HEAD");
  git("tag", "v1.13.0");
  release("v1.13.0", third, false);
  git("fetch", "-q", "origin", "+refs/tags/v1:refs/tags/v1");
  release("v1.9.0", first);
  release("v1.11.0", first, false);
  release("v1.13.0-rc.1", third);
  assert.equal(remote("v1"), second);
  git("tag", "v2.0.0");
  release("v2.0.0", third);
  assert.equal(remote("v2"), third);
  assert.equal(remote("v1"), second);
});
