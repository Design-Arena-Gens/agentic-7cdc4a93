import { getDictionary, type Locale } from "@/i18n";
import { kpis } from "@/lib/projectsRepo";
import { KpiCard } from "@/components/KpiCard";
import { StatusChart } from "@/components/StatusChart";

export default async function Dashboard({ params }: { params: { locale: Locale } }) {
  const dict = getDictionary(params.locale);
  const data = kpis();

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <KpiCard title={dict.kpis.totalProjects} value={data.total} />
        <KpiCard title={dict.kpis.activeProjects} value={data.active} />
        <KpiCard title={dict.kpis.completedProjects} value={data.completed} />
        <KpiCard title={dict.kpis.averageProgress} value={`${data.averageProgress}%`} />
      </div>

      <StatusChart data={data.byStatus} title={dict.dashboard.progressByStatus} />
    </div>
  );
}

