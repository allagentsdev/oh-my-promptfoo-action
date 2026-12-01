import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

test("only managed live evaluation uses the prepared runtime as a package fallback", async () => {
  const cwd = await mkdtemp(join(tmpdir(), "omp evaluation "));
  try {
    const cli = join(cwd, "cli.mjs");
    const prefix = join(cwd, "external runtime");
    await writeFile(
      cli,
      `console.log(JSON.stringify({
        cwd: process.cwd(),
        fallback: process.env.PROMPTFOO_PACKAGE_FALLBACK_DIR,
        args: process.argv.slice(2),
      }));`,
    );
    const evaluate = fileURLToPath(new URL("../scripts/evaluate.mjs", import.meta.url));
    for (const [executionMode, toolchainMode, fallback] of [
      ["live", "managed", prefix],
      ["live", "installed", "caller-fallback"],
      ["replay", "managed", "caller-fallback"],
    ]) {
      const child = spawnSync(process.execPath, [evaluate], {
        cwd,
        encoding: "utf8",
        env: {
          ...process.env,
          OMP_EXECUTION_MODE: executionMode,
          OMP_TOOLCHAIN_MODE: toolchainMode,
          OMP_MANAGED_PREFIX: prefix,
          OMP_CLI_PATH: cli,
          OMP_CONFIG: "evals/promptfooconfig.yaml",
          OMP_ARGS: "[]",
          OMP_ARGS_FILE: "",
          OMP_RESULTS: "",
          OMP_NATIVE_EXIT_CODE: "",
          OMP_REPLAY_RESULTS: executionMode === "replay" ? "results.json" : "",
          OMP_WORKING_DIRECTORY: "suite",
          PROMPTFOO_PACKAGE_FALLBACK_DIR: "caller-fallback",
        },
      });
      assert.equal(child.status, 0, child.stderr);
      const call = JSON.parse(child.stdout);
      assert.equal(call.cwd, cwd);
      assert.equal(call.fallback, fallback);
      assert.equal(call.args[call.args.indexOf("--working-directory") + 1], "suite");
    }
  } finally {
    await rm(cwd, { recursive: true, force: true });
  }
});
