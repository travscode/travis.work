import { notFound } from "next/navigation";
import Link from "next/link";
import { requireUser } from "@/lib/cms/auth";
import { getCmsProject, isLive } from "@/lib/cms/projects";
import { projectHref } from "@/lib/slug";
import { deleteProjectAction } from "@/app/admin/actions";
import ProjectForm from "@/components/admin/ProjectForm";
import DeleteButton from "@/components/admin/DeleteButton";

export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
  await requireUser();
  const { id } = await params;
  const project = await getCmsProject(id);
  if (!project) notFound();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-object-bold text-3xl">{project.label}</h1>
        {isLive(project) && (
          <Link href={projectHref(project)} className="text-sm text-tw-grey hover:text-tw-white" target="_blank">
            View project page ↗
          </Link>
        )}
      </div>
      <ProjectForm initial={project} />
      <form action={deleteProjectAction} className="border-t border-tw-grey-dark pt-6">
        <input type="hidden" name="id" value={project.id} />
        <DeleteButton />
      </form>
    </div>
  );
}
