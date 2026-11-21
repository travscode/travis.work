import { requireUser } from "@/lib/cms/auth";
import ProjectForm from "@/components/admin/ProjectForm";

export default async function NewProjectPage() {
  await requireUser();
  return (
    <div className="flex flex-col gap-6">
      <h1 className="font-object-bold text-3xl">New project</h1>
      <ProjectForm />
    </div>
  );
}
