import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

/**
 * How many times the doorbell has been rung, by everyone, ever.
 *
 * One number in one small file: there is a single web instance, and a database
 * for a counter would be the joke going too far. On Render the file sits on the
 * persistent disk at /var/data so it survives deploys; anywhere else it lands
 * in .data/ next to the app. COUNTER_FILE overrides both.
 */
const FILE = process.env.COUNTER_FILE ?? (existsSync("/var/data") ? "/var/data/plingplong-rings.txt" : ".data/plingplong-rings.txt");

// On globalThis so a dev-server reload does not start a second, stale counter.
const store = globalThis as typeof globalThis & { __plingplongRings?: number };

function load() {
  try {
    const n = Number.parseInt(readFileSync(FILE, "utf8"), 10);
    return Number.isSafeInteger(n) && n > 0 ? n : 0;
  } catch {
    return 0;
  }
}

export function totalRings() {
  return (store.__plingplongRings ??= load());
}

export function addRing() {
  const next = totalRings() + 1;
  store.__plingplongRings = next;
  try {
    mkdirSync(dirname(FILE), { recursive: true });
    // Written beside the file and renamed over it, so a crash mid-write cannot leave half a number.
    writeFileSync(`${FILE}.tmp`, String(next));
    renameSync(`${FILE}.tmp`, FILE);
  } catch (error) {
    // The count still lives in memory; it is only lost if the process restarts before a write succeeds.
    console.error("[rings] could not save the count:", error);
  }
  return next;
}
