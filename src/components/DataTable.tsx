import { funnelData, channelColors } from "@/data/funnelData";

export function DataTable() {
  return (
    <div className="rounded-xl border bg-card p-6 shadow-sm overflow-x-auto">
      <h3 className="text-lg font-semibold text-card-foreground mb-4">Raw Dataset</h3>
      <table className="w-full text-xs">
        <thead>
          <tr className="border-b">
            {["Date", "Channel", "Campaign", "Visitors", "Leads", "MQL", "SQL", "Customers", "Spend"].map((h) => (
              <th key={h} className="text-left py-2 px-2 font-semibold text-muted-foreground whitespace-nowrap">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {funnelData.map((row, i) => (
            <tr key={i} className="border-b last:border-0 hover:bg-muted/50 transition-colors">
              <td className="py-2 px-2 font-mono">{row.date}</td>
              <td className="py-2 px-2">
                <span className="inline-block w-2 h-2 rounded-full mr-1.5" style={{ background: channelColors[row.channel] }} />
                {row.channel}
              </td>
              <td className="py-2 px-2">{row.campaign}</td>
              <td className="py-2 px-2 font-mono text-right">{row.visitors.toLocaleString()}</td>
              <td className="py-2 px-2 font-mono text-right">{row.leads.toLocaleString()}</td>
              <td className="py-2 px-2 font-mono text-right">{row.mql.toLocaleString()}</td>
              <td className="py-2 px-2 font-mono text-right">{row.sql.toLocaleString()}</td>
              <td className="py-2 px-2 font-mono text-right">{row.customers.toLocaleString()}</td>
              <td className="py-2 px-2 font-mono text-right">${row.spend.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
