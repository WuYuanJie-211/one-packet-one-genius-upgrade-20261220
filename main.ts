import { chmodSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry: string =
  "Whisk one raw egg yolk into the dry seasoning powder, then ladle in the hot noodle water slowly so it tempers into a glossy, velvety sauce that clings to each springy noodle.";

const outPath: string = process.env.ENTRY_OUT ?? "/output/entry.txt";

if (entry.length < 1 || entry.length > 180) {
  throw new Error(`entry length ${entry.length} outside 1..180`);
}
if (!entry.endsWith(".") || entry.indexOf(".") !== entry.length - 1) {
  throw new Error("entry must be exactly one sentence ending in a full stop");
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
chmodSync(outPath, 0o644);

const readBack: string = readFileSync(outPath, "utf8");
if (readBack !== entry) {
  throw new Error("read-back content mismatch");
}
const mode: number = statSync(outPath).mode & 0o777;
if (mode !== 0o644) {
  throw new Error(`output mode ${mode.toString(8)} is not 644`);
}
