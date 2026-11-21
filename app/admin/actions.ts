"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { logIn, logOut, requireUser, signUp } from "@/lib/cms/auth";
import { deleteCmsProject, saveCmsProject, type CmsInput } from "@/lib/cms/projects";

export type FormState = { error?: string } | undefined;

const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();

export async function signUpAction(_: FormState, form: FormData): Promise<FormState> {
  try {
    await signUp(str(form, "email"), String(form.get("password") ?? ""), str(form, "name"));
  } catch (e) {
    return { error: (e as Error).message };
  }
  redirect("/admin");
}

export async function logInAction(_: FormState, form: FormData): Promise<FormState> {
  try {
    await logIn(str(form, "email"), String(form.get("password") ?? ""));
  } catch (e) {
    return { error: (e as Error).message };
  }
  redirect("/admin");
}

export async function logOutAction() {
  await logOut();
  redirect("/admin/login");
}

/** Everything that shows projects needs to pick up the change */
function refreshSite() {
  revalidatePath("/");
  revalidatePath("/work");
  revalidatePath("/work/[slug]", "page");
  revalidatePath("/sitemap.xml");
}

export async function saveProjectAction(_: FormState, form: FormData): Promise<FormState> {
  await requireUser();
  const id = str(form, "id") || null;
  const input: CmsInput = {
    status: str(form, "status") === "drop" ? "drop" : "published",
    releaseAt: str(form, "releaseAt") || undefined,
    label: str(form, "label"),
    slug: str(form, "slug") || undefined,
    year: str(form, "year") || new Date().getFullYear().toString(),
    imageUrl: str(form, "imageUrl"),
    videoUrl: str(form, "videoUrl"),
    portrait: form.get("portrait") === "on",
    services: str(form, "services"),
    client: str(form, "client"),
    agency: str(form, "agency"),
    agencyLink: str(form, "agencyLink"),
    link: str(form, "link"),
    linkLabel: str(form, "linkLabel"),
    date: str(form, "date"),
    notes: str(form, "notes"),
    details: str(form, "details"),
  };
  try {
    await saveCmsProject(id, input);
  } catch (e) {
    return { error: (e as Error).message };
  }
  refreshSite();
  redirect("/admin");
}

export async function deleteProjectAction(form: FormData) {
  await requireUser();
  await deleteCmsProject(str(form, "id"));
  refreshSite();
  redirect("/admin");
}
