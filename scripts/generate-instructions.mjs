import { readdir, writeFile } from "node:fs/promises";
import path from "node:path";

const directory = path.resolve("public/instrukcje");
const output = path.resolve("public/instrukcje-list.json");

let entries = [];
try {
  entries = await readdir(directory, { withFileTypes: true });
} catch {
  // The folder may be empty or not yet present.
}

const files = entries
  .filter((entry) => entry.isFile() && entry.name.toLowerCase().endsWith(".pdf"))
  .map((entry) => {
    const file = entry.name;
    const name = file.replace(/\.pdf$/i, "").replace(/[_-]+/g, " ").trim();
    return { name, url: `/instrukcje/${encodeURIComponent(file)}` };
  })
  .sort((a, b) => a.name.localeCompare(b.name, "pl", { sensitivity: "base" }));

await writeFile(output, JSON.stringify(files, null, 2) + "\n", "utf8");
console.log(`Generated instruction index: ${files.length} PDF file(s).`);
