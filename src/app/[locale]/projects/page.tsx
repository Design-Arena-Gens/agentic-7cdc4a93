import Link from "next/link";
import { getDictionary, type Locale } from "@/i18n";
import { listProjects } from "@/lib/projectsRepo";

export default async function ProjectsPage({ params }: { params: { locale: Locale } }) {
  const dict = getDictionary(params.locale);
  const projects = listProjects();

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">{dict.projects.title}</h1>
        <Link href={`/${params.locale}/projects/new`} className="btn btn-primary">
          {dict.nav.addProject}
        </Link>
      </div>
      <div className="overflow-x-auto">
        <table className="table">
          <thead>
            <tr>
              <th>#</th>
              <th>{dict.projects.name}</th>
              <th>{dict.projects.status}</th>
              <th>{dict.projects.progress}</th>
              <th>{dict.projects.budget}</th>
              <th>{dict.projects.actions}</th>
            </tr>
          </thead>
          <tbody>
            {projects.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center">
                  {dict.projects.empty}
                </td>
              </tr>
            ) : (
              projects.map((p) => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.name}</td>
                  <td>{p.status}</td>
                  <td>
                    <progress className="progress progress-primary w-32" value={p.progress} max="100"></progress>
                  </td>
                  <td>{p.budget.toLocaleString()}</td>
                  <td className="space-x-2">
                    <Link href={`/${params.locale}/projects/${p.id}/edit`} className="btn btn-xs">
                      {dict.projects.edit}
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

