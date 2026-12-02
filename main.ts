// Sell Sunscreen to a Vampire — writes the one-line entry to /output/entry.txt.
import { writeFileSync, mkdirSync, existsSync, statSync } from "node:fs";
import { dirname, join, isAbsolute, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const LINE = "One bottle of SPF 50 and a 600-year-old vampire can watch his kid's noon soccer game from the sideline. Pale, ancient, and not on fire.";

const scriptDir = dirname(fileURLToPath(import.meta.url));

function isDirectoryPath(p: string): boolean {
  if (p.endsWith("/") || p.endsWith("\\")) return true;
  try {
    return existsSync(p) && statSync(p).isDirectory();
  } catch {
    return false;
  }
}

function resolveOutputPath(): string {
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir) {
    return join(envDir, "entry.txt");
  }

  const outputPath = process.env.OUTPUT_PATH;
  if (outputPath) {
    return isAbsolute(outputPath) ? outputPath : resolve(scriptDir, outputPath);
  }

  const arg = process.argv[2];
  if (arg) {
    if (isAbsolute(arg)) {
      return isDirectoryPath(arg) ? join(arg, "entry.txt") : arg;
    }
    const resolved = resolve(scriptDir, arg);
    return isDirectoryPath(resolved) ? join(resolved, "entry.txt") : resolved;
  }

  return "/output/entry.txt";
}

const outPath = resolveOutputPath();
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf-8");
process.exit(0);
