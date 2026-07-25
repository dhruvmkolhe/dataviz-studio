import React from "react";
import { Database, FileText, Download, Image as ImageIcon, SlidersHorizontal } from "lucide-react";
import type { ParsedData } from "../../types";

interface HeaderProps {
  data: ParsedData;
  onExportSVG: () => void;
  onExportPNG: () => void;
  onToggleMobileSidebar?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ data, onExportSVG, onExportPNG, onToggleMobileSidebar }) => {
  return (
    <header
      className="flex items-center justify-between px-3 md:px-6 h-14 border-b border-border shrink-0 z-30"
      style={{
        background: "rgba(13,15,28,0.95)",
        backdropFilter: "blur(12px)",
        borderColor: "rgba(124,58,237,0.15)",
      }}
    >
      {/* Brand logo & title */}
      <div className="flex items-center gap-2.5">
        <div
          className="flex items-center justify-center w-7 h-7 md:w-8 md:h-8 rounded-lg shadow-lg shrink-0"
          style={{
            background: "linear-gradient(135deg, #7c3aed, #3b5bdb)",
            boxShadow: "0 0 12px rgba(124,58,237,0.4)",
          }}
        >
          <Database size={15} className="text-white" />
        </div>
        <div className="flex items-center">
          <span
            className="text-xs md:text-sm font-bold tracking-wider"
            style={{ fontFamily: "'DM Mono', monospace", letterSpacing: "0.08em", color: "#e8eaf2" }}
          >
            DATA<span style={{ color: "#7c3aed" }}>VIZ</span> STUDIO
          </span>
          <span className="ml-1.5 text-[9px] md:text-[10px] uppercase font-semibold px-1 py-0.5 rounded hidden sm:inline-block" style={{ background: "rgba(124,58,237,0.15)", color: "#a855f7", border: "1px solid rgba(124,58,237,0.3)" }}>
            PRO
          </span>
        </div>
      </div>

      {/* Dataset badge & Export / Mobile Toggle buttons */}
      <div className="flex items-center gap-2 md:gap-3">
        {data && (
          <div
            className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-md text-xs transition-all"
            style={{
              fontFamily: "'DM Mono', monospace",
              background: "rgba(124,58,237,0.08)",
              color: "#a8adc4",
              border: "1px solid rgba(124,58,237,0.25)",
            }}
          >
            <FileText size={12} className="text-purple-400" />
            <span className="font-medium text-slate-200 truncate max-w-[120px]">{data.fileName}</span>
            <span style={{ color: "#6b7094" }}>·</span>
            <span style={{ color: "#a855f7" }}>{data.rows.length} rows</span>
          </div>
        )}

        {/* Mobile controls drawer toggle */}
        <button
          onClick={onToggleMobileSidebar}
          className="md:hidden flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-semibold active:scale-95 transition-all"
          style={{
            fontFamily: "'DM Mono', monospace",
            background: "rgba(124,58,237,0.2)",
            color: "#e8eaf2",
            border: "1px solid rgba(124,58,237,0.4)",
            cursor: "pointer",
          }}
        >
          <SlidersHorizontal size={13} className="text-purple-400" />
          <span className="text-[11px]">CONTROLS</span>
        </button>

        <button
          onClick={onExportSVG}
          className="flex items-center gap-1 px-2.5 sm:px-3.5 py-1.5 rounded-md text-[11px] sm:text-xs font-semibold transition-all duration-150 active:scale-95"
          style={{
            fontFamily: "'DM Mono', monospace",
            background: "rgba(124,58,237,0.15)",
            color: "#d8b4fe",
            border: "1px solid rgba(124,58,237,0.4)",
            cursor: "pointer",
            letterSpacing: "0.03em",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(124,58,237,0.28)";
            e.currentTarget.style.color = "#ffffff";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(124,58,237,0.15)";
            e.currentTarget.style.color = "#d8b4fe";
          }}
        >
          <Download size={13} />
          <span className="hidden sm:inline">EXPORT SVG</span>
          <span className="sm:hidden">SVG</span>
        </button>

        <button
          onClick={onExportPNG}
          className="flex items-center gap-1 px-2.5 sm:px-3.5 py-1.5 rounded-md text-[11px] sm:text-xs font-semibold shadow-md transition-all duration-150 active:scale-95"
          style={{
            fontFamily: "'DM Mono', monospace",
            background: "linear-gradient(135deg, #7c3aed, #3b5bdb)",
            color: "#ffffff",
            border: "none",
            cursor: "pointer",
            letterSpacing: "0.03em",
            boxShadow: "0 2px 10px rgba(124,58,237,0.3)",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.9")}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
        >
          <ImageIcon size={13} />
          <span className="hidden sm:inline">EXPORT PNG</span>
          <span className="sm:hidden">PNG</span>
        </button>
      </div>
    </header>
  );
};
