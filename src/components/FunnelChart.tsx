import { getTotals, stageLabels, type FunnelStage } from "@/data/funnelData";

const stages: FunnelStage[] = ["visitors", "leads", "mql", "sql", "customers"];

export function FunnelChart() {
  const totals = getTotals();
  const maxVal = totals.visitors;

  return (
    <div className="rounded-xl border bg-card p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-card-foreground mb-6">Marketing Funnel</h3>
      <div className="space-y-3">
        {stages.map((stage, i) => {
          const val = totals[stage];
          const pct = (val / maxVal) * 100;
          const convFromPrev = i > 0 ? ((val / totals[stages[i - 1]]) * 100).toFixed(1) : "100";
          const hue = 210 - i * 15;
          return (
            <div key={stage} className="relative">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium text-card-foreground">{stageLabels[stage]}</span>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-mono font-semibold text-card-foreground">
                    {val.toLocaleString()}
                  </span>
                  {i > 0 && (
                    <span className="text-xs font-mono text-muted-foreground">
                      {convFromPrev}% conv
                    </span>
                  )}
                </div>
              </div>
              <div className="h-10 rounded-lg bg-muted overflow-hidden">
                <div
                  className="h-full rounded-lg transition-all duration-700 ease-out"
                  style={{
                    width: `${Math.max(pct, 3)}%`,
                    background: `hsl(${hue}, 70%, ${50 + i * 5}%)`,
                  }}
                />
              </div>
              {i < stages.length - 1 && (
                <div className="flex justify-center my-1">
                  <span className="text-xs text-destructive font-medium">
                    ▼ {((1 - totals[stages[i + 1]] / val) * 100).toFixed(1)}% drop-off
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
