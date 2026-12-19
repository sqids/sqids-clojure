# CHANGELOG

## Unreleased

## v2.0.0

- **Breaking change**. `sqids` now returns an instance directly. Remove
  `:instance` lookups and pass the instance to `encode` and `decode`. To change
  settings, call `sqids` again with an updated options map.
- Replaced the Java and JavaScript wrappers with a shared Clojure and
  ClojureScript implementation. The default blocklist ships in the JAR.
- Added support for arbitrary-size integers on the JVM. ClojureScript rejects
  unsafe integers on encode and returns `[]` on decode if any value exceeds
  `Number.MAX_SAFE_INTEGER`.
- Added checks against the upstream TypeScript implementation and JVM
  allocation limits.

## v1.0.15

- Initial implementation
