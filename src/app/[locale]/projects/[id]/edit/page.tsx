import { ProjectForm } from "@/components/ProjectForm";
import { getDictionary, type Locale } from "@/i18n";
import { getProject } from "@/lib/projectsRepo";
import { notFound } from "next/navigation";

export default function EditProjectPage({
  params,
}: {
  params: { locale: Locale; id: string };
}) {
  const dict = getDictionary(params.locale);
  const project = getProject(Number(params.id));
  if (!project) return notFound();
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">{dict.projects.update}</h1>
      <ProjectForm dict={dict} locale={params.locale} project={project} />
    </div>
  );
}

