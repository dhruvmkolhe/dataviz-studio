export type ChartType = "bar" | "stackedBar" | "line" | "area" | "pie" | "donut" | "scatter";

export interface ParsedData {
  headers: string[];
  rows: Record<string, string | number>[];
  fileName: string;
}

export interface ChartTypeConfig {
  id: ChartType;
  label: string;
  desc: string;
  iconName: string;
}

export const CHART_COLORS = [
  "#7c3aed",
  "#3b5bdb",
  "#0ea5e9",
  "#a855f7",
  "#06b6d4",
  "#8b5cf6",
  "#60a5fa",
  "#ec4899",
  "#f59e0b",
  "#10b981",
];

export const SAMPLE_DATA: ParsedData = {
  fileName: "quarterly_revenue.csv",
  headers: ["Quarter", "Revenue", "Expenses", "Profit"],
  rows: [
    { Quarter: "Q1 2023", Revenue: 142000, Expenses: 98000, Profit: 44000 },
    { Quarter: "Q2 2023", Revenue: 168000, Expenses: 104000, Profit: 64000 },
    { Quarter: "Q3 2023", Revenue: 195000, Expenses: 118000, Profit: 77000 },
    { Quarter: "Q4 2023", Revenue: 231000, Expenses: 132000, Profit: 99000 },
    { Quarter: "Q1 2024", Revenue: 187000, Expenses: 121000, Profit: 66000 },
    { Quarter: "Q2 2024", Revenue: 214000, Expenses: 128000, Profit: 86000 },
    { Quarter: "Q3 2024", Revenue: 252000, Expenses: 141000, Profit: 111000 },
    { Quarter: "Q4 2024", Revenue: 289000, Expenses: 155000, Profit: 134000 },
  ],
};

export function parseCSV(text: string, fileName: string): ParsedData {
  const lines = text.trim().split(/\r?\n/);
  if (lines.length < 2) throw new Error("CSV must have at least a header and one data row.");
  const headers = lines[0].split(",").map((h) => h.trim().replace(/^"|"$/g, ""));
  const rows = lines.slice(1).map((line) => {
    const vals = line.split(",").map((v) => v.trim().replace(/^"|"$/g, ""));
    const row: Record<string, string | number> = {};
    headers.forEach((h, i) => {
      const n = parseFloat(vals[i]);
      row[h] = isNaN(n) ? vals[i] ?? "" : n;
    });
    return row;
  });
  return { headers, rows, fileName };
}

export function numericHeaders(data: ParsedData): string[] {
  if (!data || !data.rows || data.rows.length === 0) return [];
  return data.headers.filter((h) => typeof data.rows[0]?.[h] === "number");
}
