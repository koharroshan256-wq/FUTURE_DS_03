import { getAggregatedByChannel, channels, channelColors } from "@/data/funnelData";

export function ConversionTable() {
  const byChannel = getAggregatedByChannel();

  return (
    <div className="rounded-xl border bg-card p-6 shadow-sm overflow-x-auto">
      <h3 className="text-lg font-semibold text-card-foreground mb-4">Conversion Rates by Channel</h3>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b">
            <th className="text-left py-3 px-2 font-semibold text-muted-foreground">Channel</th>
            <th className="text-right py-3 px-2 font-semibold text-muted-foreground">Visitors→Leads</th>
            <th className="text-right py-3 px-2 font-semibold text-muted-foreground">Leads→MQL</th>
            <th className="text-right py-3 px-2 font-semibold text-muted-foreground">MQL→SQL</th>
            <th className="text-right py-3 px-2 font-semibold text-muted-foreground">SQL→Customer</th>
            <th className="text-right py-3 px-2 font-semibold text-muted-foreground">Overall</th>
            <th className="text-right py-3 px-2 font-semibold text-muted-foreground">CPL</th>
            <th className="text-right py-3 px-2 font-semibold text-muted-foreground">CPC</th>
          </tr>
        </thead>
        <tbody>
          {channels.map((ch) => {
            const d = byChannel[ch];
            const v2l = ((d.leads / d.visitors) * 100).toFixed(1);
            const l2m = ((d.mql / d.leads) * 100).toFixed(1);
            const m2s = ((d.sql / d.mql) * 100).toFixed(1);
            const s2c = ((d.customers / d.sql) * 100).toFixed(1);
            const overall = ((d.customers / d.visitors) * 100).toFixed(2);
            const cpl = (d.spend / d.leads).toFixed(2);
            const cpc = (d.spend / d.customers).toFixed(2);
            return (
              <tr key={ch} className="border-b last:border-0 hover:bg-muted/50 transition-colors">
                <td className="py-3 px-2 font-medium text-card-foreground">
                  <span className="inline-block w-2.5 h-2.5 rounded-full mr-2" style={{ background: channelColors[ch] }} />
                  {ch}
                </td>
                <td className="text-right py-3 px-2 font-mono">{v2l}%</td>
                <td className="text-right py-3 px-2 font-mono">{l2m}%</td>
                <td className="text-right py-3 px-2 font-mono">{m2s}%</td>
                <td className="text-right py-3 px-2 font-mono">{s2c}%</td>
                <td className="text-right py-3 px-2 font-mono font-semibold text-accent">{overall}%</td>
                <td className="text-right py-3 px-2 font-mono">${cpl}</td>
                <td className="text-right py-3 px-2 font-mono">${cpc}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
