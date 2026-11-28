// main.ts — Doppio poster entry (make.fun, program/v1)
//
// This program hands the posted X link to the grader. It reads POST.json
// from the repository, checks that it really names an x.com status post,
// and copies it into the output directory, where the gate reads it.
//
//   MAKEFUN_BOT_DIR     repository root (default /bot)
//   MAKEFUN_OUTPUT_DIR  output directory (default /output)
//
// Run it locally:
//
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
//
// After a good run, out/POST.json is byte for byte the repo's POST.json.

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// An x.com status address: https://x.com/<handle>/status/<digits>.
// Handles are 1-15 letters, digits or underscores; the id is digits only.
// A trailing slash, query string or fragment after the id is tolerated,
// because the gate reads past those — but the core shape must be exact.
const STATUS_URL =
  /^https:\/\/x\.com\/([A-Za-z0-9_]{1,15})\/status\/([0-9]+)\/?(?:[?#].*)?$/;

// Print a clear error and stop with a non-zero exit code. Every failure
// in this program goes through here so a bad POST.json can never be
// copied silently into the output.
function fail(message: string, cause?: unknown): never {
  const detail = cause instanceof Error ? `: ${cause.message}` : "";
  console.error(`[doppio-poster] error: ${message}${detail}`);
  process.exit(1);
}

function main(): void {
  const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const source = join(botDir, "POST.json");
  const destination = join(outputDir, "POST.json");

  if (!existsSync(source)) {
    fail(`POST.json not found at ${source}`);
  }

  let raw: string;
  try {
    raw = readFileSync(source, "utf8");
  } catch (error) {
    fail(`cannot read ${source}`, error);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch (error) {
    fail(`${source} is not valid JSON`, error);
  }

  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    fail(`${source} must hold a JSON object with a "url" field`);
  }

  const url = (parsed as Record<string, unknown>).url;
  const match = typeof url === "string" ? STATUS_URL.exec(url) : null;
  if (match === null) {
    fail(
      `"url" in ${source} must be an x.com status URL like ` +
        `https://x.com/<handle>/status/<id>, got ${JSON.stringify(url)}`,
    );
  }

  try {
    mkdirSync(outputDir, { recursive: true });
    copyFileSync(source, destination);
  } catch (error) {
    fail(`cannot copy ${source} to ${destination}`, error);
  }

  // Read the copy back and compare it with the source, byte for byte:
  // the grader runs this program twice and the two runs must write the
  // same bytes, so a partial or altered copy must fail here, not later.
  let copied: string;
  try {
    copied = readFileSync(destination, "utf8");
  } catch (error) {
    fail(`cannot read back ${destination}`, error);
  }
  if (copied !== raw) {
    fail(`${destination} does not match ${source} after copying`);
  }

  console.log(`[doppio-poster] copied ${source} -> ${destination}`);
  console.log(
    `[doppio-poster] post: ${url} (@${match[1]}, status ${match[2]}, ${raw.length} bytes, copy verified)`,
  );
}

main();
