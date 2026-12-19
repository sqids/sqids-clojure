import { isUtf8 } from "node:buffer";
import { readFileSync, statSync, writeFileSync } from "node:fs";

for (const path of process.argv.slice(2)) {
  const { mode, size } = statSync(path);
  if (size > 500 * 1024) {
    console.error(path, "exceeds 500 KiB");
    process.exitCode = 1;
    continue;
  }

  const bytes = readFileSync(path);
  if (bytes.includes(0) || !isUtf8(bytes)) continue;
  const text = bytes.toString("utf8");
  if (text.startsWith("#!") && !(mode & 0o111)) {
    console.error(path, "has a shebang but is not executable");
    process.exitCode = 1;
  }

  const clean = text.replace(/[ \t]+$/gm, "").replace(/[\r\n]+$/, "");
  const formatted = clean && clean + (text.includes("\r\n") ? "\r\n" : "\n");
  if (formatted !== text) writeFileSync(path, formatted);
}
