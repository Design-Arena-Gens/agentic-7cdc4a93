"use client";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import type { ProjectStatus } from "@/lib/projectsRepo";

export function StatusChart({
  data,
  title,
}: {
  data: { status: ProjectStatus; count: number; avgProgress: number }[];
  title: string;
}) {
  const labels: Record<ProjectStatus, string> = {
    planned: "????",
    active: "???",
    delayed: "?????",
    completed: "?????",
    cancelled: "????",
  };

  const localized = data.map((d) => ({ ...d, label: labels[d.status] ?? d.status }));

  return (
    <div className="card bg-base-100 shadow">
      <div className="card-body">
        <h2 className="card-title">{title}</h2>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={localized}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="label" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="count" fill="#1d4ed8" name="???" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

