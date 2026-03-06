import { BookOpen } from "lucide-react";

const steps = [
  {
    title: "1. Calculate Conversion Rates Between Stages",
    content: `In Excel/Google Sheets, add columns after your data:
• Visitors→Leads: =Leads/Visitors (e.g., =E2/D2)
• Leads→MQL: =MQL/Leads (e.g., =F2/E2)
• MQL→SQL: =SQL/MQL (e.g., =G2/F2)
• SQL→Customers: =Customers/SQL (e.g., =H2/G2)
Format as percentage. For overall: =Customers/Visitors`,
  },
  {
    title: "2. Calculate Drop-off Percentage",
    content: `Drop-off = 1 - Conversion Rate
• Visitors→Leads drop-off: =1-(E2/D2)
• Leads→MQL drop-off: =1-(F2/E2)
• The highest drop-off % indicates funnel leakage.`,
  },
  {
    title: "3. Identify Best Performing Channel",
    content: `Use a Pivot Table:
• Rows: Marketing Channel
• Values: SUM of Visitors, Leads, Customers
• Add calculated field: Overall Conv = Customers/Visitors
• Sort by Overall Conversion descending
Or use: =SUMIFS(Customers,Channel,"Google Ads")/SUMIFS(Visitors,Channel,"Google Ads")`,
  },
  {
    title: "4. Calculate Cost Per Lead & Cost Per Customer",
    content: `• CPL = Marketing Spend / Leads → =I2/E2
• CPC (Cost Per Customer) = Marketing Spend / Customers → =I2/H2
• Use SUMIFS for channel-level: =SUMIFS(Spend,Channel,"Email")/SUMIFS(Customers,Channel,"Email")`,
  },
  {
    title: "5. Find Biggest Funnel Leakage",
    content: `Compare drop-off rates across all stage transitions:
• Calculate total drop-off for each transition using SUM
• The transition with the highest overall drop-off % is your leakage point
• Use conditional formatting to highlight the worst transitions in red`,
  },
  {
    title: "6. Create a Marketing Funnel Chart",
    content: `• Summarize totals for each stage in a column
• Insert a Bar Chart → select 2-D Bar
• Reverse the axis order so Visitors is at top
• Reduce bar gap to 0% for a funnel shape
• Apply gradient colors from blue (top) to green (bottom)
• Alternative: Use a SmartArt Pyramid in PowerPoint`,
  },
  {
    title: "7. Build a KPI Dashboard",
    content: `Create a summary sheet with:
• Total Visitors: =SUM(Visitors column)
• Total Leads: =SUM(Leads column)
• Total Customers: =SUM(Customers column)
• Overall Conversion: =Total Customers/Total Visitors
• Best Channel: =INDEX(Channels,MATCH(MAX(ConvRates),ConvRates,0))
• Use Sparklines and conditional formatting for visual appeal`,
  },
];

export function ExcelGuide() {
  return (
    <div className="rounded-xl border bg-card p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-6">
        <BookOpen className="h-5 w-5 text-[hsl(var(--chart-blue))]" />
        <h3 className="text-lg font-semibold text-card-foreground">Step-by-Step Excel / Google Sheets Guide</h3>
      </div>
      <div className="space-y-5">
        {steps.map((step) => (
          <div key={step.title} className="p-4 rounded-lg bg-muted/50">
            <p className="font-semibold text-sm text-card-foreground mb-2">{step.title}</p>
            <pre className="text-xs text-muted-foreground whitespace-pre-wrap leading-relaxed font-mono">
              {step.content}
            </pre>
          </div>
        ))}
      </div>
    </div>
  );
}
