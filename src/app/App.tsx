import { useState, useRef, useCallback } from "react";
import type { ChartType, ParsedData } from "./types";
import { SAMPLE_DATA, parseCSV, numericHeaders, CHART_COLORS } from "./types";
import { Header } from "./components/studio/Header";
import { Sidebar } from "./components/studio/Sidebar";
import { ChartCanvas } from "./components/studio/ChartCanvas";
import { DataPreviewTable } from "./components/studio/DataPreviewTable";
import { KpiSummaryCards } from "./components/studio/KpiSummaryCards";
import { exportSVG, exportPNG } from "./utils/exportUtils";

export default function App() {
  const [chartType, setChartType] = useState<ChartType>("bar");
  const [data, setData] = useState<ParsedData>(SAMPLE_DATA);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [xKey, setXKey] = useState<string>(SAMPLE_DATA.headers[0]);
  const [yKeys, setYKeys] = useState<string[]>(SAMPLE_DATA.headers.slice(1));
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const chartRef = useRef<HTMLDivElement>(null);

  const handleFileUpload = useCallback((file: File) => {
    setError(null);
    if (!file.name.endsWith(".csv")) {
      setError("Please upload a valid .csv file.");
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed = parseCSV(e.target?.result as string, file.name);
        setData(parsed);
        setXKey(parsed.headers[0]);
        const numCols = numericHeaders(parsed);
        setYKeys(numCols.slice(0, 3));
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to parse CSV file.");
      }
    };
    reader.readAsText(file);
  }, []);

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFileUpload(file);
    },
    [handleFileUpload]
  );

  const toggleYKey = (key: string) => {
    setYKeys((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]));
  };

  const activeMetric = yKeys[0] || numericHeaders(data)[0] || "";

  const chartPills: { id: ChartType; label: string }[] = [
    { id: "bar", label: "Bar" },
    { id: "stackedBar", label: "Stacked" },
    { id: "line", label: "Line" },
    { id: "area", label: "Area" },
    { id: "pie", label: "Pie" },
    { id: "donut", label: "Donut" },
    { id: "scatter", label: "Scatter" },
  ];

  return (
    <div
      className="flex flex-col min-h-screen md:h-screen bg-background text-foreground overflow-x-hidden md:overflow-hidden"
      style={{ fontFamily: "'Inter', sans-serif", background: "#07080f" }}
    >
      {/* Top Navbar Header */}
      <Header
        data={data}
        onExportSVG={() => exportSVG(chartRef.current, chartType)}
        onExportPNG={() => exportPNG(chartRef.current, chartType)}
        onToggleMobileSidebar={() => setIsMobileSidebarOpen((prev) => !prev)}
      />

      {/* Main Studio Body */}
      <div className="flex flex-col md:flex-row flex-1 overflow-x-hidden md:overflow-hidden relative">
        {/* Sidebar Controls */}
        <Sidebar
          chartType={chartType}
          setChartType={setChartType}
          data={data}
          xKey={xKey}
          setXKey={setXKey}
          yKeys={yKeys}
          toggleYKey={toggleYKey}
          onFileUpload={handleFileUpload}
          error={error}
          isOpenMobile={isMobileSidebarOpen}
          onCloseMobile={() => setIsMobileSidebarOpen(false)}
        />

        {/* Workspace Canvas & Data View */}
        <main className="flex-1 flex flex-col overflow-y-auto md:overflow-hidden p-3 md:p-5 gap-3 md:gap-4">
          {/* Quick Mobile Chart Selector Bar */}
          <div className="md:hidden flex flex-col gap-2 shrink-0">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
              {chartPills.map((pill) => {
                const active = chartType === pill.id;
                return (
                  <button
                    key={pill.id}
                    onClick={() => setChartType(pill.id)}
                    className="px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-all active:scale-95"
                    style={{
                      fontFamily: "'DM Mono', monospace",
                      background: active ? "#7c3aed" : "rgba(124,58,237,0.1)",
                      color: active ? "#ffffff" : "#a8adc4",
                      border: `1px solid ${active ? "#7c3aed" : "rgba(124,58,237,0.2)"}`,
                    }}
                  >
                    {pill.label}
                  </button>
                );
              })}
            </div>

            {/* Quick Mobile Axis Selectors */}
            <div className="flex items-center gap-2 text-xs font-mono" style={{ fontFamily: "'DM Mono', monospace" }}>
              <span className="text-[10px] text-purple-300 font-bold uppercase shrink-0">X-Axis:</span>
              <select
                value={xKey}
                onChange={(e) => setXKey(e.target.value)}
                className="flex-1 text-[11px] rounded px-2 py-1 bg-[#131629] text-white border border-purple-900/50 outline-none"
              >
                {data.headers.map((h) => (
                  <option key={h} value={h}>
                    {h}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* KPI Summary Cards */}
          <KpiSummaryCards data={data} activeMetric={activeMetric} />

          {/* Chart View Area */}
          <div
            className="flex-1 min-h-[380px] sm:min-h-[420px] md:min-h-0 rounded-xl flex flex-col overflow-hidden shadow-2xl relative shrink-0 md:shrink"
            style={{
              background: "#0d0f1c",
              border: `1px solid ${isDragging ? "rgba(124,58,237,0.7)" : "rgba(124,58,237,0.18)"}`,
              transition: "border-color 0.15s, box-shadow 0.15s",
              boxShadow: isDragging ? "0 0 24px rgba(124,58,237,0.3) inset" : "none",
            }}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={onDrop}
          >
            {/* Chart Canvas Header */}
            <div
              className="flex items-center justify-between px-3 md:px-5 py-2.5 md:py-3 border-b shrink-0 gap-2"
              style={{ borderColor: "rgba(124,58,237,0.12)" }}
            >
              <div className="min-w-0 flex-1">
                <h2
                  className="text-xs font-bold leading-none mb-1 uppercase truncate"
                  style={{ fontFamily: "'DM Mono', monospace", color: "#e8eaf2", letterSpacing: "0.06em" }}
                >
                  {chartType} CHART
                </h2>
                <p className="text-[10px] md:text-[11px] truncate" style={{ color: "#6b7094", fontFamily: "'DM Mono', monospace" }}>
                  Dimension: <span className="text-purple-400 font-semibold">{xKey}</span>{" "}
                  {chartType !== "pie" && chartType !== "donut" && chartType !== "scatter"
                    ? `· Metrics: ${yKeys.join(", ") || "None"}`
                    : ""}
                </p>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {CHART_COLORS.slice(0, yKeys.length || 1).map((c, i) => (
                  <span key={i} className="w-2 md:w-2.5 h-2 md:h-2.5 rounded-full" style={{ background: c }} />
                ))}
              </div>
            </div>

            {/* Recharts Canvas */}
            <div ref={chartRef} className="w-full h-[320px] sm:h-[380px] md:h-full flex-1 p-2 md:p-5 relative min-h-[300px]">
              {yKeys.length === 0 && chartType !== "pie" && chartType !== "donut" && chartType !== "scatter" ? (
                <div className="h-full flex flex-col items-center justify-center gap-2">
                  <p className="text-xs font-mono text-center px-4" style={{ color: "#6b7094", fontFamily: "'DM Mono', monospace" }}>
                    Select at least one Y-axis numeric metric from the sidebar
                  </p>
                </div>
              ) : (
                <ChartCanvas data={data} chartType={chartType} xKey={xKey} yKeys={yKeys} />
              )}
            </div>
          </div>

          {/* Raw CSV Data Preview Table */}
          <DataPreviewTable data={data} />
        </main>
      </div>
    </div>
  );
}
