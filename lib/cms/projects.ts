import "server-only";
import crypto from "node:crypto";
import { getDoc, setDoc } from "@/lib/cms/store";
import { slugify } from "@/lib/slug";

/**
 * Projects added through /admin. They sit alongside the ones in data/projects.js.
 *
 * status "published": live straight away.
 * status "drop":      hidden until `releaseAt`. Until then the homepage shows a
 *                     single "next drop" spine with a countdown; once the date
 *                     passes it's treated as published automatically.
 */
export type CmsStatus = "published" | "drop";

export interface CmsProject {
  id: string;
  status: CmsStatus;
  releaseAt?: string; // ISO date, drops only
  label: string;
  slug?: string;
  year: string;
  imageUrl: string;
  videoUrl?: string;
  portrait?: boolean;
  services?: string;
  client?: string;
  agency?: string;
  agencyLink?: string;
  link?: string;
  linkLabel?: string;
  date?: string;
  notes?: string; // HTML snippet, shown on the homepage card
  details?: string; // markdown for the /work page (frontmatter allowed)
  createdAt: string;
  updatedAt: string;
}

export type CmsInput = Omit<CmsProject, "id" | "createdAt" | "updatedAt">;

export const getCmsProjects = () => getDoc<CmsProject[]>("projects", []);

export const isLive = (p: CmsProject, now = Date.now()) =>
  p.status === "published" || (!!p.releaseAt && Date.parse(p.releaseAt) <= now);

/** When it went (or goes) live, used for ordering: newest first. */
const liveAt = (p: CmsProject) => Date.parse(p.releaseAt || p.createdAt);

export async function getLiveCmsProjects() {
  const now = Date.now();
  return (await getCmsProjects()).filter((p) => isLive(p, now)).sort((a, b) => liveAt(b) - liveAt(a));
}

/** The one upcoming drop to tease: whichever releases soonest. */
export async function getNextDrop() {
  const now = Date.now();
  return (
    (await getCmsProjects())
      .filter((p) => p.status === "drop" && p.releaseAt && Date.parse(p.releaseAt) > now)
      .sort((a, b) => Date.parse(a.releaseAt!) - Date.parse(b.releaseAt!))[0] ?? null
  );
}

export async function getCmsProject(id: string) {
  return (await getCmsProjects()).find((p) => p.id === id) ?? null;
}

function clean(input: CmsInput): CmsInput {
  if (!input.label.trim()) throw new Error("Give the project a name.");
  if (!input.imageUrl.trim()) throw new Error("Add an image path or URL.");
  if (input.status === "drop" && (!input.releaseAt || isNaN(Date.parse(input.releaseAt)))) {
    throw new Error("Drops need a release date.");
  }
  const out = { ...input, slug: input.slug ? slugify(input.slug) : undefined };
  if (out.status === "published") delete out.releaseAt;
  // Drop empty strings so optional fields stay optional
  for (const k of Object.keys(out) as (keyof CmsInput)[]) {
    if (out[k] === "") delete out[k];
  }
  return out;
}

export async function saveCmsProject(id: string | null, input: CmsInput) {
  const data = clean(input);
  const all = await getCmsProjects();
  const now = new Date().toISOString();
  if (id) {
    const i = all.findIndex((p) => p.id === id);
    if (i === -1) throw new Error("That project no longer exists.");
    all[i] = { ...data, id, createdAt: all[i].createdAt, updatedAt: now };
  } else {
    all.unshift({ ...data, id: crypto.randomUUID(), createdAt: now, updatedAt: now });
  }
  await setDoc("projects", all);
}

export async function deleteCmsProject(id: string) {
  await setDoc("projects", (await getCmsProjects()).filter((p) => p.id !== id));
}
