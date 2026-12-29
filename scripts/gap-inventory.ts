import fs from "node:fs";
import path from "node:path";

const ROOT_DIR = path.resolve(__dirname, "..");
const DATA_DIR = path.join(ROOT_DIR, "src/core/data");
const OUTPUT_FILE = path.join(ROOT_DIR, "docs/proposals/gap-inventory.raw.md");
const GAP_PATTERN = /\bTODO\b|not modeled|deferred|\bgap\b|Unmodeled/gi;

const walkFiles = (directory: string): string[] => {
  const entries = fs.readdirSync(directory, { withFileTypes: true });
  const files: string[] = [];

  for (const entry of entries) {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...walkFiles(entryPath));
    } else if (entry.isFile() && entry.name.endsWith(".ts")) {
      files.push(entryPath);
    }
  }

  return files;
};

const findOwnerId = (
  content: string,
  matchIndex: number,
  relativeFile: string,
): string => {
  const prefix = content.slice(0, matchIndex);
  const idPattern = /\b(?:id|key)\s*:\s*["'`]([^"'`]+)["'`]/g;
  let nearestId: string | null = null;
  let nearestIndex = -1;
  let match: RegExpExecArray | null;

  while ((match = idPattern.exec(prefix)) !== null) {
    if (match.index >= nearestIndex) {
      nearestIndex = match.index;
      nearestId = match[1];
    }
  }

  if (nearestId) {
    return nearestId;
  }

  const fileName = path.basename(relativeFile, path.extname(relativeFile));
  return fileName;
};

const hits: string[] = [];

for (const filePath of walkFiles(DATA_DIR).sort()) {
  const content = fs.readFileSync(filePath, "utf8");
  const lines = content.split(/\r?\n/);
  const lineOffsets: number[] = [];
  let offset = 0;

  for (const line of lines) {
    lineOffsets.push(offset);
    offset += line.length + 1;
  }

  for (let lineIndex = 0; lineIndex < lines.length; lineIndex += 1) {
    const line = lines[lineIndex].trim();
    GAP_PATTERN.lastIndex = 0;

    if (!GAP_PATTERN.test(line)) {
      continue;
    }

    const relativeFile = path
      .relative(ROOT_DIR, filePath)
      .split(path.sep)
      .join("/");
    const matchIndex = lineOffsets[lineIndex];
    const ownerId = findOwnerId(content, matchIndex, relativeFile);
    hits.push(`${relativeFile} | ${ownerId} | ${line}`);
  }
}

hits.sort((left, right) =>
  left.localeCompare(right, "en", { sensitivity: "base" }),
);

fs.mkdirSync(path.dirname(OUTPUT_FILE), { recursive: true });
fs.writeFileSync(OUTPUT_FILE, `${hits.join("\n")}${hits.length ? "\n" : ""}`);
