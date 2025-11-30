"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Locale, Dictionary } from "@/i18n";
import type { Project } from "@/lib/projectsRepo";

export function ProjectForm({
  dict,
  locale,
  project,
}: {
  dict: Dictionary;
  locale: Locale;
  project?: Project;
}) {
  const router = useRouter();
  const [form, setForm] = useState({
    name: project?.name ?? "",
    description: project?.description ?? "",
    budget: project?.budget ?? 0,
    start_date: project?.start_date ?? "",
    end_date: project?.end_date ?? "",
    status: project?.status ?? "planned",
    progress: project?.progress ?? 0,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const method = project ? "PUT" : "POST";
      const url = project ? `/api/projects/${project.id}` : `/api/projects`;
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          budget: Number(form.budget),
          progress: Number(form.progress),
        }),
      });
      if (!res.ok) throw new Error(await res.text());
      router.push(`/${locale}/projects`);
      router.refresh();
    } catch (err: any) {
      setError(err?.message ?? "Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="card bg-base-100 shadow max-w-3xl" onSubmit={submit}>
      <div className="card-body space-y-4">
        <div className="form-control">
          <label className="label">
            <span className="label-text">{dict.projects.name}</span>
          </label>
          <input
            className="input input-bordered"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            required
          />
        </div>
        <div className="form-control">
          <label className="label">
            <span className="label-text">{dict.projects.description}</span>
          </label>
          <textarea
            className="textarea textarea-bordered"
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="form-control">
            <label className="label">
              <span className="label-text">{dict.projects.budget}</span>
            </label>
            <input
              type="number"
              className="input input-bordered"
              value={form.budget}
              onChange={(e) => setForm((f) => ({ ...f, budget: Number(e.target.value) }))}
              min={0}
            />
          </div>
          <div className="form-control">
            <label className="label">
              <span className="label-text">{dict.projects.startDate}</span>
            </label>
            <input
              type="date"
              className="input input-bordered"
              value={form.start_date}
              onChange={(e) => setForm((f) => ({ ...f, start_date: e.target.value }))}
            />
          </div>
          <div className="form-control">
            <label className="label">
              <span className="label-text">{dict.projects.endDate}</span>
            </label>
            <input
              type="date"
              className="input input-bordered"
              value={form.end_date}
              onChange={(e) => setForm((f) => ({ ...f, end_date: e.target.value }))}
            />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="form-control">
            <label className="label">
              <span className="label-text">{dict.projects.status}</span>
            </label>
            <select
              className="select select-bordered"
              value={form.status}
              onChange={(e) => setForm((f) => ({ ...f, status: e.target.value as any }))}
            >
              <option value="planned">{dict.projects.statuses.planned}</option>
              <option value="active">{dict.projects.statuses.active}</option>
              <option value="delayed">{dict.projects.statuses.delayed}</option>
              <option value="completed">{dict.projects.statuses.completed}</option>
              <option value="cancelled">{dict.projects.statuses.cancelled}</option>
            </select>
          </div>
          <div className="form-control">
            <label className="label">
              <span className="label-text">{dict.projects.progress}</span>
            </label>
            <input
              type="number"
              className="input input-bordered"
              value={form.progress}
              onChange={(e) => setForm((f) => ({ ...f, progress: Number(e.target.value) }))}
              min={0}
              max={100}
            />
          </div>
        </div>
        {error ? <div className="alert alert-error">{error}</div> : null}
        <div className="card-actions justify-end">
          <button className={`btn btn-primary ${loading ? "btn-disabled" : ""}`} disabled={loading}>
            {project ? dict.projects.update : dict.projects.create}
          </button>
        </div>
      </div>
    </form>
  );
}

