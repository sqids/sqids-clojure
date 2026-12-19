# Repository guidelines

Keep the dependency-free runtime in `src/org/sqids/clojure.cljc`. Keep helpers
private and buffers local to each call. Instances can be shared across threads.
Preserve arbitrary JVM integers and JavaScript safe-integer checks.

Update the README and changelog when public behavior changes. Test it in
`test/org/sqids/clojure_test.cljc` with known IDs and seeded properties.
Keep the reference harness in `test/` and benchmarks in `dev/`.

## Checks

- Run `npm run lint:all` before `bin/kaocha` so formatting changes do not
  invalidate coverage. Keep the 90% threshold and include all algorithm loops.
- Run `SQIDS_SPEC_DIR=/path/to/sqids-spec bin/parity` for algorithm changes.
  It compares the JVM and advanced-compiled ClojureScript with upstream.
- Run `bin/benchmark` and `bin/benchmark-node` for performance changes. Enforce
  JVM allocation budgets and treat timings as informational.

## Dependencies

Use stable releases at least 14 days old. Document security exceptions with
upstream links. Keep CI tool versions, action SHAs and
npm pins in sync. Preserve the npm age gate. Remove the Markdown linter
overrides once upstream allows the fixed versions of KaTeX, markdown-it and
smol-toml.

Regenerate `resources/org/sqids/clojure/blocklist.json` with
`bin/update-blocklist`. A missing resource must fail the build.
