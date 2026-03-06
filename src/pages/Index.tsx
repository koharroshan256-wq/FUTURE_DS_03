import { Users, UserCheck, Target, DollarSign, TrendingDown, BarChart3 } from "lucide-react";
import { KPICard } from "@/components/KPICard";
import { FunnelChart } from "@/components/FunnelChart";
import { ConversionTable } from "@/components/ConversionTable";
import { ChannelPerformance } from "@/components/ChannelPerformance";
import { InsightsPanel } from "@/components/InsightsPanel";
import { DataTable } from "@/components/DataTable";
import { ExcelGuide } from "@/components/ExcelGuide";
import { getTotals, getAggregatedByChannel, channels } from "@/data/funnelData";

const Index = () => {
  const totals = getTotals();
  const byChannel = getAggregatedByChannel();

  const overallConv = ((totals.customers / totals.visitors) * 100).toFixed(2);

  let bestChannel: string = channels[0];
  let bestConv = 0;
  for (const ch of channels) {
    const conv = byChannel[ch].customers / byChannel[ch].visitors;
    if (conv > bestConv) { bestConv = conv; bestChannel = ch; }
  }

  const drops = [
    { stage: "Visitors→Leads", pct: 1 - totals.leads / totals.visitors },
    { stage: "Leads→MQL", pct: 1 - totals.mql / totals.leads },
    { stage: "MQL→SQL", pct: 1 - totals.sql / totals.mql },
    { stage: "SQL→Customers", pct: 1 - totals.customers / totals.sql },
  ];
  const highestDrop = drops.reduce((a, b) => a.pct > b.pct ? a : b);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center gap-3">
          <BarChart3 className="h-6 w-6 text-primary" />
          <div>
            <h1 className="text-xl font-bold text-card-foreground">Marketing Funnel & Conversion Analysis</h1>
            <p className="text-xs text-muted-foreground">Internship Project — Q1 2025 Performance Dashboard</p>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <KPICard title="Total Visitors" value={totals.visitors.toLocaleString()} icon={Users} color="blue" />
          <KPICard title="Total Leads" value={totals.leads.toLocaleString()} icon={UserCheck} color="teal" />
          <KPICard title="Total Customers" value={totals.customers.toLocaleString()} icon={Target} color="amber" />
          <KPICard title="Overall Conv. Rate" value={`${overallConv}%`} icon={TrendingDown} color="violet" />
          <KPICard title="Best Channel" value={bestChannel} subtitle={`${(bestConv * 100).toFixed(2)}% conv`} icon={BarChart3} color="teal" />
          <KPICard title="Highest Drop-off" value={highestDrop.stage} subtitle={`${(highestDrop.pct * 100).toFixed(1)}% loss`} icon={TrendingDown} color="rose" />
        </div>

        {/* Funnel + Channel Chart */}
        <div className="grid lg:grid-cols-2 gap-6">
          <FunnelChart />
          <ChannelPerformance />
        </div>

        {/* Conversion Table */}
        <ConversionTable />

        {/* Insights */}
        <InsightsPanel />

        {/* Excel Guide */}
        <ExcelGuide />

        {/* Raw Data */}
        <DataTable />
      </main>
    </div>
  );
};

export default Index;
