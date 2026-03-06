export interface FunnelRecord {
  date: string;
  channel: string;
  campaign: string;
  visitors: number;
  leads: number;
  mql: number;
  sql: number;
  customers: number;
  spend: number;
}

export const funnelData: FunnelRecord[] = [
  // Social Media
  { date: "2025-01-01", channel: "Social Media", campaign: "New Year Promo", visitors: 12500, leads: 875, mql: 438, sql: 175, customers: 53, spend: 3200 },
  { date: "2025-01-15", channel: "Social Media", campaign: "Brand Awareness Q1", visitors: 9800, leads: 686, mql: 343, sql: 137, customers: 41, spend: 2800 },
  { date: "2025-02-01", channel: "Social Media", campaign: "Valentine Special", visitors: 15200, leads: 1064, mql: 532, sql: 213, customers: 64, spend: 4500 },
  { date: "2025-02-15", channel: "Social Media", campaign: "Product Launch", visitors: 18000, leads: 1260, mql: 630, sql: 252, customers: 76, spend: 5200 },
  { date: "2025-03-01", channel: "Social Media", campaign: "Spring Sale", visitors: 11000, leads: 770, mql: 385, sql: 154, customers: 46, spend: 3100 },

  // Google Ads
  { date: "2025-01-01", channel: "Google Ads", campaign: "Search - Brand Terms", visitors: 22000, leads: 2200, mql: 1320, sql: 660, customers: 231, spend: 8500 },
  { date: "2025-01-15", channel: "Google Ads", campaign: "Search - Product", visitors: 18500, leads: 1850, mql: 1110, sql: 555, customers: 194, spend: 7200 },
  { date: "2025-02-01", channel: "Google Ads", campaign: "Display Retargeting", visitors: 14000, leads: 980, mql: 490, sql: 196, customers: 59, spend: 5800 },
  { date: "2025-02-15", channel: "Google Ads", campaign: "Search - Competitor", visitors: 16000, leads: 1280, mql: 768, sql: 384, customers: 134, spend: 6500 },
  { date: "2025-03-01", channel: "Google Ads", campaign: "Performance Max", visitors: 20000, leads: 2000, mql: 1200, sql: 600, customers: 210, spend: 8000 },

  // Email Marketing
  { date: "2025-01-01", channel: "Email Marketing", campaign: "Newsletter Jan", visitors: 5500, leads: 825, mql: 578, sql: 289, customers: 116, spend: 800 },
  { date: "2025-01-15", channel: "Email Marketing", campaign: "Drip Campaign", visitors: 4200, leads: 630, mql: 441, sql: 221, customers: 88, spend: 600 },
  { date: "2025-02-01", channel: "Email Marketing", campaign: "Re-engagement", visitors: 3800, leads: 570, mql: 399, sql: 200, customers: 80, spend: 550 },
  { date: "2025-02-15", channel: "Email Marketing", campaign: "Product Update", visitors: 6200, leads: 930, mql: 651, sql: 326, customers: 130, spend: 900 },
  { date: "2025-03-01", channel: "Email Marketing", campaign: "Spring Newsletter", visitors: 4800, leads: 720, mql: 504, sql: 252, customers: 101, spend: 700 },

  // Organic Search
  { date: "2025-01-01", channel: "Organic Search", campaign: "SEO - Blog Content", visitors: 28000, leads: 1680, mql: 840, sql: 336, customers: 101, spend: 1200 },
  { date: "2025-01-15", channel: "Organic Search", campaign: "SEO - Landing Pages", visitors: 25000, leads: 1500, mql: 750, sql: 300, customers: 90, spend: 1100 },
  { date: "2025-02-01", channel: "Organic Search", campaign: "SEO - Technical", visitors: 30000, leads: 1800, mql: 900, sql: 360, customers: 108, spend: 1300 },
  { date: "2025-02-15", channel: "Organic Search", campaign: "SEO - Video Content", visitors: 22000, leads: 1320, mql: 660, sql: 264, customers: 79, spend: 1000 },
  { date: "2025-03-01", channel: "Organic Search", campaign: "SEO - Guides", visitors: 26000, leads: 1560, mql: 780, sql: 312, customers: 94, spend: 1150 },

  // Referral
  { date: "2025-01-01", channel: "Referral", campaign: "Partner Program", visitors: 3500, leads: 455, mql: 273, sql: 137, customers: 55, spend: 500 },
  { date: "2025-01-15", channel: "Referral", campaign: "Affiliate Network", visitors: 4200, leads: 546, mql: 328, sql: 164, customers: 66, spend: 650 },
  { date: "2025-02-01", channel: "Referral", campaign: "Customer Referral", visitors: 2800, leads: 392, mql: 235, sql: 118, customers: 47, spend: 400 },
  { date: "2025-02-15", channel: "Referral", campaign: "Influencer Collab", visitors: 5500, leads: 715, mql: 429, sql: 215, customers: 86, spend: 900 },
  { date: "2025-03-01", channel: "Referral", campaign: "Co-marketing", visitors: 3200, leads: 416, mql: 250, sql: 125, customers: 50, spend: 480 },
];

export type FunnelStage = "visitors" | "leads" | "mql" | "sql" | "customers";

export const stageLabels: Record<FunnelStage, string> = {
  visitors: "Website Visitors",
  leads: "Leads Generated",
  mql: "Marketing Qualified Leads",
  sql: "Sales Qualified Leads",
  customers: "Customers",
};

export const channels = ["Social Media", "Google Ads", "Email Marketing", "Organic Search", "Referral"] as const;

export const channelColors: Record<string, string> = {
  "Social Media": "hsl(var(--chart-violet))",
  "Google Ads": "hsl(var(--chart-blue))",
  "Email Marketing": "hsl(var(--chart-teal))",
  "Organic Search": "hsl(var(--chart-amber))",
  "Referral": "hsl(var(--chart-rose))",
};

export function getAggregatedByChannel() {
  const result: Record<string, { visitors: number; leads: number; mql: number; sql: number; customers: number; spend: number }> = {};
  for (const ch of channels) {
    result[ch] = { visitors: 0, leads: 0, mql: 0, sql: 0, customers: 0, spend: 0 };
  }
  for (const row of funnelData) {
    const agg = result[row.channel];
    agg.visitors += row.visitors;
    agg.leads += row.leads;
    agg.mql += row.mql;
    agg.sql += row.sql;
    agg.customers += row.customers;
    agg.spend += row.spend;
  }
  return result;
}

export function getTotals() {
  let visitors = 0, leads = 0, mql = 0, sql = 0, customers = 0, spend = 0;
  for (const row of funnelData) {
    visitors += row.visitors;
    leads += row.leads;
    mql += row.mql;
    sql += row.sql;
    customers += row.customers;
    spend += row.spend;
  }
  return { visitors, leads, mql, sql, customers, spend };
}
