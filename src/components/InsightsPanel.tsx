import { getAggregatedByChannel, getTotals, channels } from "@/data/funnelData";
import { Lightbulb, TrendingUp, TrendingDown, Target } from "lucide-react";

export function InsightsPanel() {
  const totals = getTotals();
  const byChannel = getAggregatedByChannel();

  // Find best channel by overall conversion
  let bestChannel: string = channels[0];
  let bestConv = 0;
  for (const ch of channels) {
    const conv = byChannel[ch].customers / byChannel[ch].visitors;
    if (conv > bestConv) { bestConv = conv; bestChannel = ch; }
  }

  // Find lowest cost per customer
  let cheapestChannel: string = channels[0];
  let lowestCPC = Infinity;
  for (const ch of channels) {
    const cpc = byChannel[ch].spend / byChannel[ch].customers;
    if (cpc < lowestCPC) { lowestCPC = cpc; cheapestChannel = ch; }
  }

  // Biggest drop-off
  const stages = [
    { from: "Visitors", to: "Leads", drop: 1 - totals.leads / totals.visitors },
    { from: "Leads", to: "MQL", drop: 1 - totals.mql / totals.leads },
    { from: "MQL", to: "SQL", drop: 1 - totals.sql / totals.mql },
    { from: "SQL", to: "Customers", drop: 1 - totals.customers / totals.sql },
  ];
  const biggestDrop = stages.reduce((a, b) => a.drop > b.drop ? a : b);

  const insights = [
    {
      icon: TrendingUp,
      title: "Best Performing Channel",
      text: `${bestChannel} achieves the highest overall conversion rate at ${(bestConv * 100).toFixed(2)}%. Focus more budget here for maximum ROI.`,
      color: "text-[hsl(var(--chart-teal))]",
    },
    {
      icon: TrendingDown,
      title: "Biggest Funnel Leakage",
      text: `The ${biggestDrop.from} → ${biggestDrop.to} stage has the highest drop-off at ${(biggestDrop.drop * 100).toFixed(1)}%. Implement lead nurturing and qualification improvements at this stage.`,
      color: "text-destructive",
    },
    {
      icon: Target,
      title: "Most Cost-Efficient Channel",
      text: `${cheapestChannel} has the lowest cost per customer at $${lowestCPC.toFixed(2)}. Consider scaling this channel while maintaining quality.`,
      color: "text-[hsl(var(--chart-blue))]",
    },
    {
      icon: Lightbulb,
      title: "Recommendations",
      text: `1) Increase investment in ${bestChannel} and ${cheapestChannel}. 2) Improve lead qualification between ${biggestDrop.from} and ${biggestDrop.to}. 3) A/B test landing pages to improve visitor-to-lead conversion. 4) Implement lead scoring to better identify MQLs.`,
      color: "text-[hsl(var(--chart-amber))]",
    },
  ];

  return (
    <div className="rounded-xl border bg-card p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-card-foreground mb-4">Business Insights & Recommendations</h3>
      <div className="space-y-4">
        {insights.map((ins) => (
          <div key={ins.title} className="flex gap-4 p-4 rounded-lg bg-muted/50">
            <ins.icon className={`h-5 w-5 mt-0.5 shrink-0 ${ins.color}`} />
            <div>
              <p className="font-semibold text-sm text-card-foreground">{ins.title}</p>
              <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{ins.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
