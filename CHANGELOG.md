# Changelog

## Unreleased

- Pin the source and caller-installed runtimes to `oh-my-promptfoo@1.34.1` for per-test token reporting. Promptfoo remains at `0.125.1`.

## 1.6.3 - 2026-12-16

- Use Node.js 22.24.0 for evaluation and reporting to pick up the December security fixes. The Promptfoo and oh-my-promptfoo versions stay unchanged.

## 1.3.0 - 2026-11-27

- Discover a matching installed runtime from the suite config directory on manual live evals, so callers can omit `toolchain-mode` and `dependency-directory`. Explicit inputs and the defaults for other runs are unchanged.

## 1.2.2 - 2026-11-27

- Pin the source and caller-installed runtimes to `oh-my-promptfoo@1.33.1`, including zero grader usage reporting for `file-read`. Promptfoo remains at `0.125.1`.
- Update the Biome development dependency to `2.6.8`.

## 1.2.1 - 2026-11-27

- Pin the source and caller-installed runtimes to `oh-my-promptfoo@1.33.0`, keeping Promptfoo at `0.125.1`.
- Update the artifact download Action used in validation and the Biome development dependency.

## 1.2.0 - 2026-11-10

- Align source and caller-installed reporting on `oh-my-promptfoo@1.31.0`, with native `promptfoo@0.125.1`. Verify current external-run reporting with the published package, including original runtime errors and unknown process status.

- Update pinned pnpm setup and artifact upload Actions, and the Biome development dependency.

- Clarify which responsibilities belong to the Action and which stay in caller workflows. Describe supported official Action mappings without promising every helper input.

- Add optional sanitized PR comments and native Promptfoo viewer sharing. Keep both off by default, use explicit caller credentials, and expose their confirmed URLs.

- Report a current external native evaluation with its original exit code, preserving failures, runtime errors and native scoring policy without rerunning models. Document official Action migration mappings, workflow filtering, persistent caching and remaining gaps.

- Use the reviewed source reporter to explain unavailable measurements and show collapsed execution timing. Measure runtime preparation through the existing evaluation environment.

- Keep the README focused on getting started, with the full reference and a source-backed comparison with the official Promptfoo Action under docs/.

## 1.1.1 - 2026-11-09

- Use the reviewed reporter that names unlabelled `skill-used` and `not-skill-used` checks after their string skill targets when public labels are enabled. Keep explicit metrics first and other assertion values private.

## 1.1.0 - 2026-11-09

- Use exact caller-installed public packages with `toolchain-mode: installed` and `dependency-directory`, skipping source cloning, dependency installation and building. Verify the package's public CLI/reporting exports and its resolved Promptfoo version against the reviewed pins; reject missing or mismatched installations without a fallback.

- Respect caller package-registry and authentication configuration when installing the frozen toolchain. Fail registry errors without a public-feed fallback; cover successful routing and rejected authentication through a real credential-free registry fixture.

## 1.0.1 - 2026-11-09

- Name the root Action `oh-my-promptfoo Evals` and document Marketplace publication, independent stable semantic versions and immutable SHA pinning.

- Use the shared reporter's nested criterion counts, approved stable case IDs, and native rubric cost estimates based on recorded prices and model identity. Preserve unknown measurements, native verdicts and full test-block links.

## 1.0.0 - 2026-11-09

- Select live or replay execution at runtime. Replay reads an approved native scored-result file through the shared package reporter, skips candidate/grader calls and labels all measurements as historical. Live remains the default.

- Move the reusable native Promptfoo Action from `allagentsdev/oh-my-promptfoo` to this repository, keeping its existing inputs, outputs, private results, live completion lines, suite summaries and optional scored-result artifacts.
- Use the public CLI and reporting helpers from an immutable `oh-my-promptfoo` source commit and its frozen dependency lockfile. Evaluation, selection, scoring and accounting remain owned by Promptfoo and the package.
