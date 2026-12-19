# [`sqids-clojure`](https://sqids.org/clojure)

[![sqids-clojure on Clojars](https://img.shields.io/clojars/v/org.sqids/sqids-clojure.svg)](https://clojars.org/org.sqids/sqids-clojure) [![workflow status](https://github.com/sqids/sqids-clojure/actions/workflows/clojure.yml/badge.svg)](https://github.com/sqids/sqids-clojure/actions/workflows/clojure.yml)

Sqids turns a sequence of non-negative integers into a short ID and back again.
Clojure and ClojureScript share the same implementation and need no additional
runtime dependencies.

## Installation

Use the latest release on [Clojars](https://clojars.org/org.sqids/sqids-clojure).

For `deps.edn`, add this entry to `:deps`.

```clojure
org.sqids/sqids-clojure {:mvn/version "2.0.0"}
```

For Leiningen, add this vector to `:dependencies`.

```clojure
[org.sqids/sqids-clojure "2.0.0"]
```

## Usage

```clojure
(require '[org.sqids.clojure :as sqids])

(def codec (sqids/sqids))
(sqids/encode codec [1 2 3]) ; "86Rf07"
(sqids/decode codec "86Rf07") ; [1 2 3]
```

In 2.0.0, `sqids` returns the instance directly. If upgrading from 1.0.x, remove
any `:instance` lookup and pass the return value to `encode` and `decode`.
Neither function accepts a map. Keep the options map if you need to save
settings or build another instance.

```clojure
(def options {:min-length 10})
(def padded (sqids/sqids options))
(sqids/encode padded [1 2 3]) ; "86Rf07xd4z"
```

Instances can be reused across threads. The JVM supports arbitrary-size
integers. ClojureScript accepts integers up to 9,007,199,254,740,991.

Several IDs can decode to the same numbers, including IDs that the blocklist
would prevent you from generating. To check whether an ID is canonical for
your settings, encode the decoded numbers again.

```clojure
(defn canonical? [id]
  (= id (sqids/encode codec (sqids/decode codec id))))
```

An empty sequence encodes to `""`. Decoding returns `[]` for an empty ID, a
character outside the alphabet, or an integer above the ClojureScript limit
when running in JavaScript. Invalid arguments and exhausted blocklist retries
throw `ExceptionInfo`.

## Options

Omitted options use the values in `sqids/default-options`.

- `:alphabet` must contain at least three ASCII characters with no duplicates.
  The default uses lowercase letters, uppercase letters and digits.
- `:min-length` sets a minimum length from 0 to 255 for nonempty IDs.
  The default is 0.
- `:block-list` replaces the bundled set of words. Use `#{}` to disable filtering.

```clojure
(def hex-codec (sqids/sqids {:alphabet "0123456789abcdef"}))
(sqids/encode hex-codec [1 2 3]) ; "489158"

(def filtered (sqids/sqids {:block-list #{"86Rf07"}}))
(sqids/encode filtered [1 2 3]) ; "se8ojk"
```

Matching ignores case. Three-character words match only whole IDs. Longer words
containing digits match only at either end. Other longer words match anywhere.
Words shorter than three characters are ignored.

## Development

Use Java 21, the Clojure CLI, Node.js 22.22.1+, npm 11.10+, shfmt and
ShellCheck. On macOS, run `bin/setup`. On other platforms, install the tools
and run these commands once per checkout.

```bash
npm ci
npm run prepare
```

The repository disables npm install scripts, so run `npm run prepare` explicitly
to enable Husky. On commit, lint-staged formats and checks staged files, then
Husky runs `bin/kaocha`. To check every tracked file as CI does, run
`npm run lint:all`. Formatting changes stay in the working tree for review.

Run `bin/kaocha` for just the JVM and ClojureScript tests. Reports go to
`target/coverage/` and `target/test-results/junit.xml`.

To compare both runtimes with the [TypeScript reference](https://github.com/sqids/sqids-spec),
run `npm ci` in its checkout, then run this command here.

```bash
SQIDS_SPEC_DIR=/path/to/sqids-spec bin/parity
```

`bin/benchmark` checks JVM allocation limits. `bin/benchmark-node` measures
ClojureScript with advanced optimizations. Compare timings on the same machine
and runtime.

Run `bin/update-blocklist` with Babashka to refresh the bundled blocklist.
Run `clojure -T:build jar` to build the source JAR. Run the tests separately.

## License

[MIT](LICENSE)
