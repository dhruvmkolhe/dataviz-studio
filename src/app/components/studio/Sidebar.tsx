import React, { useRef } from "react";
import {
  BarChart2,
  BarChart3,
  LineChart,
  AreaChart as AreaChartIcon,
  PieChart as PieChartIcon,
  Disc,
  ScatterChart,
  Upload,
  ChevronRight,
  X,
} from "lucide-react";
import type { ChartType, ParsedData } from "../../types";
import { numericHeaders, CHART_COLORS } from "../../types";

interface SidebarProps {
  chartType: ChartType;
  setChartType: (type: ChartType) => void;
  data: ParsedData;
  xKey: string;
  setXKey: (key: string) => void;
  yKeys: string[];
  toggleYKey: (key: string) => void;
  onFileUpload: (file: File) => void;
  error: string | null;
  isOpenMobile?: boolean;
  onCloseMobile?: () => void;
}

const CHART_TYPES: { id: ChartType; label: string; icon: React.ReactNode; desc: string }[] = [
  { id: "bar", label: "Bar Chart", icon: <BarChart2 size={16} />, desc: "Compare values across categories" },
  { id: "stackedBar", label: "Stacked Bar", icon: <BarChart3 size={16} />, desc: "Show cumulative series comparison" },
  { id: "line", label: "Line Chart", icon: <LineChart size={16} />, desc: "Show trends & continuity" },
  { id: "area", label: "Area Chart", icon: <AreaChartIcon size={16} />, desc: "Highlight volume over time" },
  { id: "pie", label: "Pie Chart", icon: <PieChartIcon size={16} />, desc: "Proportional segment distribution" },
  { id: "donut", label: "Donut Chart", icon: <Disc size={16} />, desc: "Modern hollow distribution breakdown" },
  { id: "scatter", label: "Scatter Plot", icon: <ScatterChart size={16} />, desc: "Identify multi-metric correlations" },
];

export const Sidebar: React.FC<SidebarProps> = ({
  chartType,
  setChartType,
  data,
  xKey,
  setXKey,
  yKeys,
  toggleYKey,
  onFileUpload,
  error,
  isOpenMobile = false,
  onCloseMobile,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const numHeaders = numericHeaders(data);

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isOpenMobile && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-xs z-40 md:hidden transition-opacity"
          onClick={onCloseMobile}
        />
      )}

      <aside
        className={`w-80 max-w-[85vw] md:w-72 shrink-0 flex flex-col border-r border-border overflow-y-auto z-50 fixed inset-y-0 left-0 md:static md:z-auto transition-transform duration-300 ease-in-out ${
          isOpenMobile ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
        style={{
          background: "#0d0f1c",
          borderColor: "rgba(124,58,237,0.15)",
          scrollbarWidth: "none",
          boxShadow: isOpenMobile ? "4px 0 24px rgba(0,0,0,0.6)" : "none",
        }}
      >
        {/* Mobile Header with Close Button */}
        <div className="md:hidden flex items-center justify-between px-4 py-3 border-b" style={{ borderColor: "rgba(124,58,237,0.15)" }}>
          <span className="text-xs font-bold uppercase tracking-wider text-purple-300" style={{ fontFamily: "'DM Mono', monospace" }}>
            Studio Controls
          </span>
          <button
            onClick={onCloseMobile}
            className="p-1 rounded-md text-slate-400 hover:text-white"
            style={{ background: "rgba(124,58,237,0.15)", border: "1px solid rgba(124,58,237,0.3)" }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Chart Type Selector */}
        <div className="p-4">
          <p className="text-[11px] font-bold mb-3 tracking-widest uppercase" style={{ fontFamily: "'DM Mono', monospace", color: "#6b7094" }}>
            Chart Type
          </p>
          <div className="flex flex-col gap-1.5">
            {CHART_TYPES.map((ct) => {
              const isActive = chartType === ct.id;
              return (
                <button
                  key={ct.id}
                  onClick={() => {
                    setChartType(ct.id);
                    if (onCloseMobile) onCloseMobile();
                  }}
                  className="flex items-start gap-3 px-3 py-2 rounded-lg text-left transition-all duration-150 w-full group"
                  style={{
                    background: isActive ? "rgba(124,58,237,0.16)" : "transparent",
                    border: isActive ? "1px solid rgba(124,58,237,0.4)" : "1px solid transparent",
                    color: isActive ? "#e8eaf2" : "#6b7094",
                    cursor: "pointer",
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) e.currentTarget.style.background = "rgba(255,255,255,0.03)";
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) e.currentTarget.style.background = "transparent";
                  }}
                >
                  <span style={{ color: isActive ? "#7c3aed" : "#6b7094", marginTop: "2px" }}>{ct.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold leading-tight mb-0.5">{ct.label}</p>
                    <p className="text-[10px] leading-tight truncate" style={{ color: "#6b7094", fontFamily: "'DM Mono', monospace" }}>
                      {ct.desc}
                    </p>
                  </div>
                  {isActive && <ChevronRight size={12} className="mt-1 shrink-0" style={{ color: "#7c3aed" }} />}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mx-4 border-t" style={{ borderColor: "rgba(124,58,237,0.12)" }} />

        {/* Axis Configuration */}
        <div className="p-4">
          <p className="text-[11px] font-bold mb-3 tracking-widest uppercase" style={{ fontFamily: "'DM Mono', monospace", color: "#6b7094" }}>
            Axis Mapping
          </p>

          {/* X Axis */}
          <div className="mb-3">
            <label className="text-xs mb-1.5 block font-medium" style={{ color: "#a8adc4", fontFamily: "'DM Mono', monospace" }}>
              X AXIS (Category / Dimension)
            </label>
            <select
              value={xKey}
              onChange={(e) => setXKey(e.target.value)}
              className="w-full text-xs rounded-md px-2.5 py-2 appearance-none font-mono"
              style={{
                background: "#131629",
                border: "1px solid rgba(124,58,237,0.25)",
                color: "#e8eaf2",
                fontFamily: "'DM Mono', monospace",
                outline: "none",
                cursor: "pointer",
              }}
            >
              {data.headers.map((h) => (
                <option key={h} value={h}>
                  {h}
                </option>
              ))}
            </select>
          </div>

          {/* Y Axis Selection */}
          {chartType !== "pie" && chartType !== "donut" && chartType !== "scatter" && (
            <div>
              <label className="text-xs mb-1.5 block font-medium" style={{ color: "#a8adc4", fontFamily: "'DM Mono', monospace" }}>
                Y AXIS (Numeric Metrics)
              </label>
              <div className="flex flex-col gap-1 max-h-44 overflow-y-auto pr-1">
                {numHeaders.map((h) => {
                  const isSelected = yKeys.includes(h);
                  const colorIndex = yKeys.indexOf(h);
                  return (
                    <label
                      key={h}
                      className="flex items-center gap-2 px-2.5 py-2 rounded-md cursor-pointer transition-colors"
                      style={{
                        background: isSelected ? "rgba(124,58,237,0.12)" : "rgba(255,255,255,0.02)",
                        border: `1px solid ${isSelected ? "rgba(124,58,237,0.35)" : "rgba(255,255,255,0.05)"}`,
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleYKey(h)}
                        className="accent-purple-600 w-3 h-3 cursor-pointer"
                      />
                      <span
                        className="text-xs font-mono truncate"
                        style={{ color: isSelected ? "#e8eaf2" : "#a8adc4", fontFamily: "'DM Mono', monospace" }}
                      >
                        {h}
                      </span>
                      {isSelected && (
                        <span
                          className="ml-auto w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ background: CHART_COLORS[colorIndex % CHART_COLORS.length] }}
                        />
                      )}
                    </label>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <div className="mx-4 border-t" style={{ borderColor: "rgba(124,58,237,0.12)" }} />

        {/* CSV File Import */}
        <div className="p-4">
          <p className="text-[11px] font-bold mb-3 tracking-widest uppercase" style={{ fontFamily: "'DM Mono', monospace", color: "#6b7094" }}>
            Import Data
          </p>
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) {
                onFileUpload(f);
                if (onCloseMobile) onCloseMobile();
              }
            }}
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-semibold transition-all duration-150"
            style={{
              fontFamily: "'DM Mono', monospace",
              background: "rgba(124,58,237,0.12)",
              border: "1px dashed rgba(124,58,237,0.4)",
              color: "#a8adc4",
              cursor: "pointer",
              letterSpacing: "0.04em",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(124,58,237,0.22)";
              e.currentTarget.style.color = "#e8eaf2";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(124,58,237,0.12)";
              e.currentTarget.style.color = "#a8adc4";
            }}
          >
            <Upload size={13} />
            UPLOAD CSV FILE
          </button>

          {error && (
            <div
              className="mt-2.5 flex items-start gap-1.5 text-xs px-2.5 py-2 rounded-md"
              style={{
                background: "rgba(224,49,49,0.1)",
                border: "1px solid rgba(224,49,49,0.25)",
                color: "#f87171",
                fontFamily: "'DM Mono', monospace",
              }}
            >
              <X size={12} className="mt-0.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}
        </div>

        {/* Dataset Summary Footer */}
        <div className="mt-auto p-4">
          <div className="rounded-lg p-3" style={{ background: "#07080f", border: "1px solid rgba(124,58,237,0.15)" }}>
            <p className="text-[10px] font-bold mb-2 uppercase tracking-wider" style={{ color: "#6b7094", fontFamily: "'DM Mono', monospace" }}>
              DATASET METRICS
            </p>
            <div className="flex flex-col gap-1.5">
              {[
                ["Total Rows", data.rows.length],
                ["Total Columns", data.headers.length],
                ["Numeric Metrics", numHeaders.length],
              ].map(([label, val]) => (
                <div key={label} className="flex justify-between text-xs font-mono" style={{ fontFamily: "'DM Mono', monospace" }}>
                  <span style={{ color: "#6b7094" }}>{label}</span>
                  <span style={{ color: "#7c3aed" }} className="font-bold">
                    {val}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
