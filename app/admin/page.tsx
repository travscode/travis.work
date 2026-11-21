import Link from "next/link";
import { requireUser } from "@/lib/cms/auth";
import { getCmsProjects, getNextDrop, isLive } from "@/lib/cms/projects";
import { usingRedis } from "@/lib/cms/store";
import { getWork } from "@/lib/work";
import { logOutAction } from "@/app/admin/actions";
import { buttonClass } from "@/components/admin/AuthForm";
import LocalTime from "@/components/admin/LocalTime";

export default async function AdminHome() {
  const user = await requireUser();
  const [projects, nextDrop] = await Promise.all([getCmsProjects(), getNextDrop()]);
  const now = Date.now();
  const staticCount = getWork().length;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-object-bold text-3xl">Projects</h1>
          <div className="text-sm text-tw-grey mt-1">
            Logged in as {user.name || user.email}.{" "}
            <form action={logOutAction} className="inline">
              <button className="underline hover:text-tw-white">Log out</button>
            </form>
          </div>
        </div>
        <Link href="/admin/projects/new" className={buttonClass}>
          + New project
        </Link>
      </div>

      {!usingRedis() && process.env.NODE_ENV === "production" && (
        <p className="rounded-lg border border-tw-accent/40 bg-tw-accent/10 p-3 text-sm text-tw-accent">
          No database is connected, so changes can&apos;t be saved on the live site. Add Upstash Redis
          (KV_REST_API_URL and KV_REST_API_TOKEN) in your hosting env.
        </p>
      )}

      {nextDrop && (
        <div className="rounded-xl border border-tw-white/20 p-4 text-sm">
          <span className="text-tw-grey">On the homepage now:</span>{" "}
          <span className="font-object-bold">Next drop</span>, releasing{" "}
          <LocalTime iso={nextDrop.releaseAt!} />. Only the soonest upcoming drop is shown.
        </div>
      )}

      {projects.length === 0 ? (
        <p className="text-tw-grey text-sm">
          Nothing added here yet. Projects you create show up on the homepage, ahead of the {staticCount}{" "}
          already in the code.
        </p>
      ) : (
        <ul className="divide-y divide-tw-grey-dark border-y border-tw-grey-dark">
          {projects.map((p) => {
            const live = isLive(p, now);
            return (
              <li key={p.id}>
                <Link
                  href={`/admin/projects/${p.id}`}
                  className="flex items-center gap-4 py-3 hover:bg-tw-grey-dark/30 px-2 -mx-2 rounded"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.imageUrl} alt="" className="h-12 w-12 rounded object-cover bg-tw-grey-dark shrink-0" />
                  <div className="min-w-0 flex-1">
                    <div className="font-object-bold truncate">{p.label}</div>
                    <div className="text-xs text-tw-grey truncate">
                      {[p.year, p.client].filter(Boolean).join(" · ")}
                    </div>
                  </div>
                  <span
                    className={
                      p.status === "drop" && !live
                        ? "rounded-full border border-tw-accent text-tw-accent px-2.5 py-0.5 text-[11px]"
                        : "rounded-full border border-tw-grey px-2.5 py-0.5 text-[11px] text-tw-grey"
                    }
                  >
                    {p.status === "drop" ? (
                      live ? (
                        "Dropped"
                      ) : (
                        <>
                          Drop · <LocalTime iso={p.releaseAt!} />
                        </>
                      )
                    ) : (
                      "Published"
                    )}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
      <p className="text-xs text-tw-grey">
        The {staticCount} projects in data/projects.js still live in the code and aren&apos;t editable here.
      </p>
    </div>
  );
}
