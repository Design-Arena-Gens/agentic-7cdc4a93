import { db } from "./db";

export type ProjectStatus = "planned" | "active" | "delayed" | "completed" | "cancelled";

export interface Project {
  id: number;
  name: string;
  description?: string;
  budget: number;
  start_date?: string;
  end_date?: string;
  status: ProjectStatus;
  progress: number;
  created_at: string;
  updated_at: string;
}

export interface ProjectInput {
  name: string;
  description?: string;
  budget?: number;
  start_date?: string;
  end_date?: string;
  status?: ProjectStatus;
  progress?: number;
}

export function listProjects(): Project[] {
  return db.prepare("SELECT * FROM projects ORDER BY created_at DESC").all() as Project[];
}

export function getProject(id: number): Project | undefined {
  return db.prepare("SELECT * FROM projects WHERE id = ?").get(id) as Project | undefined;
}

export function createProject(input: ProjectInput): Project {
  const now = new Date().toISOString();
  const stmt = db.prepare(
    `INSERT INTO projects (name, description, budget, start_date, end_date, status, progress, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
  );
  const info = stmt.run(
    input.name,
    input.description ?? "",
    input.budget ?? 0,
    input.start_date ?? null,
    input.end_date ?? null,
    input.status ?? "planned",
    input.progress ?? 0,
    now,
    now
  );
  return getProject(Number(info.lastInsertRowid))!;
}

export function updateProject(id: number, input: ProjectInput): Project | undefined {
  const now = new Date().toISOString();
  const current = getProject(id);
  if (!current) return undefined;
  const stmt = db.prepare(
    `UPDATE projects
     SET name = ?, description = ?, budget = ?, start_date = ?, end_date = ?, status = ?, progress = ?, updated_at = ?
     WHERE id = ?`
  );
  stmt.run(
    input.name ?? current.name,
    input.description ?? current.description,
    input.budget ?? current.budget,
    input.start_date ?? current.start_date,
    input.end_date ?? current.end_date,
    input.status ?? current.status,
    input.progress ?? current.progress,
    now,
    id
  );
  return getProject(id);
}

export function deleteProject(id: number): void {
  db.prepare("DELETE FROM projects WHERE id = ?").run(id);
}

export function kpis() {
  const total = db.prepare("SELECT COUNT(*) as c FROM projects").get() as any;
  const active = db.prepare("SELECT COUNT(*) as c FROM projects WHERE status = 'active'").get() as any;
  const completed = db.prepare("SELECT COUNT(*) as c FROM projects WHERE status = 'completed'").get() as any;
  const avg = db.prepare("SELECT AVG(progress) as a FROM projects").get() as any;
  const byStatus = db
    .prepare(
      "SELECT status, COUNT(*) as count, AVG(progress) as avgProgress FROM projects GROUP BY status ORDER BY count DESC"
    )
    .all() as { status: ProjectStatus; count: number; avgProgress: number }[];
  return {
    total: total.c ?? 0,
    active: active.c ?? 0,
    completed: completed.c ?? 0,
    averageProgress: Math.round((avg.a ?? 0) as number),
    byStatus,
  };
}

