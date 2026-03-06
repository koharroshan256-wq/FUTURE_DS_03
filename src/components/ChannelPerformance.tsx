import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { getAggregatedByChannel, channels } from "@/data/funnelData";

export function ChannelPerformance() {
  const byChannel = getAggregatedByChannel();
  const data = channels.map((ch) => ({
    name: ch,
    Visitors: byChannel[ch].visitors,
    Leads: byChannel[ch].leads,
    MQL: byChannel[ch].mql,
    SQL: byChannel[ch].sql,
    Customers: byChannel[ch].customers,
  }));

  return (
    <div className="rounded-xl border bg-card p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-card-foreground mb-4">Channel Performance Comparison</h3>
      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="name" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
          <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
          <Tooltip
            contentStyle={{
              background: "hsl(var(--card))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "8px",
              fontSize: 12,
            }}
          />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Bar dataKey="Leads" fill="hsl(var(--chart-blue))" radius={[4, 4, 0, 0]} />
          <Bar dataKey="MQL" fill="hsl(var(--chart-teal))" radius={[4, 4, 0, 0]} />
          <Bar dataKey="SQL" fill="hsl(var(--chart-amber))" radius={[4, 4, 0, 0]} />
          <Bar dataKey="Customers" fill="hsl(var(--chart-rose))" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
