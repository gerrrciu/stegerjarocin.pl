import { copyFile, mkdir } from "node:fs/promises";
import path from "node:path";

const dist = path.resolve("dist");
await mkdir(dist, { recursive: true });
await copyFile(path.join(dist, "index.html"), path.join(dist, "404.html"));
console.log("Created GitHub Pages SPA fallback: dist/404.html");
