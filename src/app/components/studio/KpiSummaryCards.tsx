import React from "react";
import { TrendingUp, Award, BarChart3, Hash } from "lucide-react";
import type { ParsedData } from "../../types";

interface KpiSummaryCardsProps {
  data: ParsedData;
  activeMetric: string;
}

export const KpiSummaryCards: React.FC<KpiSummaryCardsProps> = ({ data, activeMetric }) => {
  if (!activeMetric || !data || data.rows.length === 0) return null;

  const values = data.rows
    .map((r) => r[activeMetric])
    .filter((v): v is number => typeof v === "number" && !isNaN(v));

  if (values.length === 0) return null;

  const total = values.reduce((sum, v) => sum + v, 0);
  const avg = total / values.length;
  const max = Math.max(...values);
  const min = Math.min(...values);

  const formatVal = (num: number) => {
    if (Math.abs(num) >= 1_000_000) return (num / 1_000_000).toFixed(2) + "M";
    if (Math.abs(num) >= 1_000) return (num / 1_000).toFixed(1) + "k";
    return num.toLocaleString();
  };

  const cards = [
    { label: "Total Sum", value: formatVal(total), icon: <TrendingUp size={14} className="text-purple-400" />, accent: "#7c3aed" },
    { label: "Average", value: formatVal(avg), icon: <BarChart3 size={14} className="text-blue-400" />, accent: "#3b5bdb" },
    { label: "Maximum", value: formatVal(max), icon: <Award size={14} className="text-cyan-400" />, accent: "#0ea5e9" },
    { label: "Data Points", value: values.length.toString(), icon: <Hash size={14} className="text-pink-400" />, accent: "#a855f7" },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 md:gap-3 shrink-0">
      {cards.map((card, i) => (
        <div
          key={i}
          className="rounded-lg p-2.5 md:p-3 flex flex-col justify-between border transition-all duration-150"
          style={{
            background: "#0d0f1c",
            borderColor: "rgba(124,58,237,0.15)",
          }}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] md:text-[11px] font-medium uppercase tracking-wider truncate" style={{ fontFamily: "'DM Mono', monospace", color: "#6b7094" }}>
              {card.label}
            </span>
            <div className="p-1 rounded-md shrink-0" style={{ background: "rgba(124,58,237,0.08)" }}>
              {card.icon}
            </div>
          </div>
          <div className="flex items-baseline justify-between gap-1 overflow-hidden">
            <span className="text-base md:text-lg font-bold tracking-tight truncate" style={{ fontFamily: "'DM Mono', monospace", color: "#e8eaf2" }}>
              {card.value}
            </span>
            <span className="text-[9px] md:text-[10px] truncate" style={{ fontFamily: "'DM Mono', monospace", color: card.accent }}>
              {activeMetric}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};
