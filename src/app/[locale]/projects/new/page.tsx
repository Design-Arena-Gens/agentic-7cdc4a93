import { ProjectForm } from "@/components/ProjectForm";
import { getDictionary, type Locale } from "@/i18n";

export default function NewProjectPage({ params }: { params: { locale: Locale } }) {
  const dict = getDictionary(params.locale);
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">{dict.projects.create}</h1>
      <ProjectForm dict={dict} locale={params.locale} />
    </div>
  );
}

