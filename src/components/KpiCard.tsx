import React from "react";

export function KpiCard({
  title,
  value,
  subtitle,
}: {
  title: string;
  value: string | number;
  subtitle?: string;
}) {
  return (
    <div className="stats shadow bg-base-100 w-full">
      <div className="stat">
        <div className="stat-title">{title}</div>
        <div className="stat-value">{value}</div>
        {subtitle ? <div className="stat-desc">{subtitle}</div> : null}
      </div>
    </div>
  );
}

