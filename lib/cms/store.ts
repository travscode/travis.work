import "server-only";
import fs from "node:fs/promises";
import path from "node:path";

/**
 * Tiny key/value store for the CMS. Each key holds one JSON document.
 *
 * - In production it uses Upstash Redis over its REST API (no extra package).
 *   Connect "Upstash for Redis" from the Vercel Marketplace and it sets
 *   KV_REST_API_URL + KV_REST_API_TOKEN for you (UPSTASH_REDIS_REST_* works too).
 * - Without those env vars it falls back to a local JSON file (.cms/db.json),
 *   which is fine for `pnpm dev` but can't be written on Vercel.
 */

const REDIS_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const REDIS_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const PREFIX = "cms:";
const FILE = path.join(process.cwd(), ".cms", "db.json");

export const usingRedis = () => !!(REDIS_URL && REDIS_TOKEN);

async function redis(command: (string | number)[]) {
  const res = await fetch(REDIS_URL!, {
    method: "POST",
    headers: { Authorization: `Bearer ${REDIS_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(command),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`CMS store error (${res.status})`);
  const data = (await res.json()) as { result?: unknown; error?: string };
  if (data.error) throw new Error(`CMS store error: ${data.error}`);
  return data.result;
}

async function readFile(): Promise<Record<string, unknown>> {
  try {
    return JSON.parse(await fs.readFile(FILE, "utf8"));
  } catch {
    return {};
  }
}

export async function getDoc<T>(key: string, fallback: T): Promise<T> {
  if (usingRedis()) {
    const raw = await redis(["GET", PREFIX + key]);
    return typeof raw === "string" ? (JSON.parse(raw) as T) : fallback;
  }
  const db = await readFile();
  return (db[key] as T) ?? fallback;
}

export async function setDoc<T>(key: string, value: T): Promise<void> {
  if (usingRedis()) {
    await redis(["SET", PREFIX + key, JSON.stringify(value)]);
    return;
  }
  try {
    const db = await readFile();
    db[key] = value;
    await fs.mkdir(path.dirname(FILE), { recursive: true });
    await fs.writeFile(FILE, JSON.stringify(db, null, 2));
  } catch (e) {
    throw new Error(
      "Couldn't save. On a live server the CMS needs a database: add Upstash Redis " +
        "(KV_REST_API_URL and KV_REST_API_TOKEN) in your hosting env. " +
        `(${(e as Error).message})`,
    );
  }
}
