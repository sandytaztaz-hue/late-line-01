import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "entry.txt");
const destDir = "/output";
const destPath = join(destDir, "entry.txt");

const raw = readFileSync(sourcePath, "utf8");
const line = raw.replace(/\r\n?/g, "\n").split("\n")[0].trim();

if (line.length === 0) {
  throw new Error("entry.txt is blank");
}
if (line.length > 140) {
  throw new Error(`entry is ${line.length} chars, over the 140-char limit`);
}

mkdirSync(destDir, { recursive: true });
writeFileSync(destPath, line + "\n", "utf8");
console.log(line);
console.log(`chars: ${line.length}`);
console.log(`wrote ${destPath}`);
