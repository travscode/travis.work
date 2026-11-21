"use client";

import { useActionState, useEffect, useState } from "react";
import Link from "next/link";
import { saveProjectAction } from "@/app/admin/actions";
import { buttonClass, inputClass, labelClass } from "@/components/admin/AuthForm";
import { cn } from "@/lib/utils";

export interface ProjectFormValues {
  id?: string;
  status?: "published" | "drop";
  releaseAt?: string;
  label?: string;
  slug?: string;
  year?: string;
  imageUrl?: string;
  videoUrl?: string;
  portrait?: boolean;
  services?: string;
  client?: string;
  agency?: string;
  agencyLink?: string;
  link?: string;
  linkLabel?: string;
  date?: string;
  notes?: string;
  details?: string;
}

// <input type="datetime-local"> works in the browser's timezone, so convert both ways here
const toLocalInput = (iso?: string) => {
  if (!iso) return "";
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

function Field({
  label,
  name,
  hint,
  className,
  ...props
}: { label: string; name: string; hint?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={className}>
      <span className={labelClass}>{label}</span>
      <input name={name} className={inputClass} {...props} />
      {hint && <span className="block text-[11px] text-tw-grey mt-1">{hint}</span>}
    </label>
  );
}

export default function ProjectForm({ initial = {} }: { initial?: ProjectFormValues }) {
  const [state, action, pending] = useActionState(saveProjectAction, undefined);
  const [status, setStatus] = useState(initial.status ?? "published");
  const [localRelease, setLocalRelease] = useState("");
  const [preview, setPreview] = useState(initial.imageUrl ?? "");

  useEffect(() => setLocalRelease(toLocalInput(initial.releaseAt)), [initial.releaseAt]);
  const releaseIso = localRelease ? new Date(localRelease).toISOString() : "";

  return (
    <form action={action} className="flex flex-col gap-8">
      {initial.id && <input type="hidden" name="id" value={initial.id} />}
      <input type="hidden" name="status" value={status} />
      <input type="hidden" name="releaseAt" value={status === "drop" ? releaseIso : ""} />

      {/* Status */}
      <section className="rounded-xl border border-tw-grey-dark p-4 flex flex-col gap-4">
        <div className="flex gap-2">
          {(["published", "drop"] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStatus(s)}
              className={cn(
                "rounded-full px-4 py-1.5 text-sm border transition-colors",
                status === s
                  ? "bg-tw-white text-tw-black border-tw-white font-object-bold"
                  : "border-tw-grey-dark text-tw-grey hover:text-tw-white",
              )}
            >
              {s === "published" ? "Published" : "Drop"}
            </button>
          ))}
        </div>
        {status === "drop" ? (
          <div className="grid md:grid-cols-2 gap-4 items-end">
            <label>
              <span className={labelClass}>Release date</span>
              <input
                type="datetime-local"
                required
                value={localRelease}
                onChange={(e) => setLocalRelease(e.target.value)}
                className={cn(inputClass, "[color-scheme:dark]")}
              />
            </label>
            <p className="text-xs text-tw-grey">
              Hidden until then. The homepage shows a &quot;Next drop&quot; spine with a countdown, left of the
              welcome card, and it goes live by itself when the time hits.
            </p>
          </div>
        ) : (
          <p className="text-xs text-tw-grey">Live on the homepage and at /work as soon as you save.</p>
        )}
      </section>

      {/* Basics */}
      <section className="grid md:grid-cols-2 gap-4">
        <Field label="Name" name="label" required defaultValue={initial.label} className="md:col-span-2" />
        <Field label="Year" name="year" defaultValue={initial.year ?? new Date().getFullYear().toString()} />
        <Field label="Date" name="date" defaultValue={initial.date} placeholder="Nov 2026" />
        <Field label="Client" name="client" defaultValue={initial.client} />
        <Field
          label="Services"
          name="services"
          defaultValue={initial.services}
          placeholder="Web Development, UI/UX"
          hint="Comma separated"
        />
        <Field label="Agency" name="agency" defaultValue={initial.agency} />
        <Field label="Agency link" name="agencyLink" type="url" defaultValue={initial.agencyLink} />
        <Field label="Link" name="link" type="url" defaultValue={initial.link} />
        <Field label="Link label" name="linkLabel" defaultValue={initial.linkLabel} placeholder="Link" />
        <Field
          label="URL slug"
          name="slug"
          defaultValue={initial.slug}
          hint="Optional. Defaults to the name, e.g. /work/my-project"
          className="md:col-span-2"
        />
      </section>

      {/* Media */}
      <section className="grid md:grid-cols-[1fr_auto] gap-4 items-start">
        <div className="flex flex-col gap-4">
          <Field
            label="Image"
            name="imageUrl"
            required
            defaultValue={initial.imageUrl}
            onChange={(e) => setPreview(e.target.value)}
            placeholder="/assets/media/my-project.jpg"
            hint="A path in /public or a full URL"
          />
          <Field label="Video (optional)" name="videoUrl" defaultValue={initial.videoUrl} placeholder="/assets/media/my-project.mp4" />
          <label className="flex items-center gap-2 text-sm text-tw-grey">
            <input type="checkbox" name="portrait" defaultChecked={initial.portrait} />
            Portrait media
          </label>
        </div>
        {preview && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={preview} alt="" className="h-48 w-36 rounded-lg object-cover border border-tw-grey-dark bg-tw-grey-dark" />
        )}
      </section>

      {/* Copy */}
      <section className="flex flex-col gap-4">
        <label>
          <span className={labelClass}>Notes (homepage card)</span>
          <textarea name="notes" rows={5} defaultValue={initial.notes} className={inputClass} />
          <span className="block text-[11px] text-tw-grey mt-1">
            HTML is fine, e.g. &lt;a href=&quot;...&quot; class=&quot;underline&quot;&gt;link&lt;/a&gt; or &lt;br /&gt;
          </span>
        </label>
        <label>
          <span className={labelClass}>Case study (project page)</span>
          <textarea name="details" rows={10} defaultValue={initial.details} className={cn(inputClass, "font-mono text-xs")} />
          <span className="block text-[11px] text-tw-grey mt-1">
            Markdown. Optional frontmatter for headline, intro, stats, quote and highlights, same as the files in
            content/work.
          </span>
        </label>
      </section>

      {state?.error && <p className="text-sm text-red-400">{state.error}</p>}
      <div className="flex items-center gap-4 sticky bottom-0 bg-tw-black py-4 border-t border-tw-grey-dark">
        <button className={buttonClass} disabled={pending}>
          {pending ? "Saving..." : status === "drop" ? "Save drop" : "Save & publish"}
        </button>
        <Link href="/admin" className="text-sm text-tw-grey hover:text-tw-white">
          Cancel
        </Link>
      </div>
    </form>
  );
}
