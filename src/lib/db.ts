import Database from "better-sqlite3";
import fs from "fs";
import path from "path";

function isVercel(): boolean {
  return process.env.VERCEL === "1" || process.env.NOW_BUILDER === "1";
}

const dataDir = path.join(process.cwd(), "data");
const dbFile = path.join(dataDir, "database.sqlite");

function ensureDir(p: string) {
  try {
    fs.mkdirSync(p, { recursive: true });
  } catch {
    // ignore
  }
}

let db: Database.Database;

if (isVercel()) {
  // Use in-memory DB on Vercel (ephemeral)
  db = new Database(":memory:");
} else {
  ensureDir(dataDir);
  db = new Database(dbFile);
}

// Initialize schema
db.exec(`
CREATE TABLE IF NOT EXISTS projects (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  description TEXT,
  budget REAL DEFAULT 0,
  start_date TEXT,
  end_date TEXT,
  status TEXT DEFAULT 'planned',
  progress INTEGER DEFAULT 0,
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now'))
);
`);

// Seed minimal data if empty
const row = db.prepare("SELECT COUNT(*) as c FROM projects").get() as { c: number };
if (row.c === 0) {
  const insert = db.prepare(
    `INSERT INTO projects (name, description, budget, start_date, end_date, status, progress)
     VALUES (@name, @description, @budget, @start_date, @end_date, @status, @progress)`
  );
  const sample = [
    {
      name: "????? ????? ???????",
      description: "????? ????? ?????? ??????? ?? ???????",
      budget: 1200000,
      start_date: "2025-01-01",
      end_date: "2025-12-31",
      status: "active",
      progress: 45,
    },
    {
      name: "????? ???? ????",
      description: "???? ???? ????? ???????? ??????",
      budget: 800000,
      start_date: "2025-03-01",
      end_date: "2025-10-30",
      status: "planned",
      progress: 10,
    },
    {
      name: "????? ??????? ????????",
      description: "????? ?????? LED ????? ??????",
      budget: 500000,
      start_date: "2025-02-15",
      end_date: "2025-08-15",
      status: "active",
      progress: 60,
    },
    {
      name: "????? ???????? ???????",
      description: "??? ??????? ?????? ???????",
      budget: 300000,
      start_date: "2024-09-01",
      end_date: "2025-05-31",
      status: "completed",
      progress: 100,
    },
  ];
  const insertMany = db.transaction((rows: any[]) => {
    for (const r of rows) insert.run(r);
  });
  insertMany(sample);
}

export { db };

