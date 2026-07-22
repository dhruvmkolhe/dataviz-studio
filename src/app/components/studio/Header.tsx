import React from "react";
import { Database, FileText, Download, Image as ImageIcon } from "lucide-react";
import type { ParsedData } from "../../types";

interface HeaderProps {
  data: ParsedData;
  onExportSVG: () => void;
  onExportPNG: () => void;
}

export const Header: React.FC<HeaderProps> = ({ data, onExportSVG, onExportPNG }) => {
  return (
    <header
      className="flex items-center justify-between px-6 h-14 border-b border-border shrink-0 z-10"
      style={{
        background: "rgba(13,15,28,0.95)",
        backdropFilter: "blur(12px)",
        borderColor: "rgba(124,58,237,0.15)",
      }}
    >
      {/* Brand logo & title */}
      <div className="flex items-center gap-3">
        <div
          className="flex items-center justify-center w-8 h-8 rounded-lg shadow-lg"
          style={{
            background: "linear-gradient(135deg, #7c3aed, #3b5bdb)",
            boxShadow: "0 0 12px rgba(124,58,237,0.4)",
          }}
        >
          <Database size={16} className="text-white" />
        </div>
        <div>
          <span
            className="text-sm font-bold tracking-wider"
            style={{ fontFamily: "'DM Mono', monospace", letterSpacing: "0.08em", color: "#e8eaf2" }}
          >
            DATA<span style={{ color: "#7c3aed" }}>VIZ</span> STUDIO
          </span>
          <span className="ml-2 text-[10px] uppercase font-semibold px-1.5 py-0.5 rounded" style={{ background: "rgba(124,58,237,0.15)", color: "#a855f7", border: "1px solid rgba(124,58,237,0.3)" }}>
            PRO
          </span>
        </div>
      </div>

      {/* Dataset badge & Export buttons */}
      <div className="flex items-center gap-3">
        {data && (
          <div
            className="flex items-center gap-2 px-3 py-1 rounded-md text-xs transition-all"
            style={{
              fontFamily: "'DM Mono', monospace",
              background: "rgba(124,58,237,0.08)",
              color: "#a8adc4",
              border: "1px solid rgba(124,58,237,0.25)",
            }}
          >
            <FileText size={12} className="text-purple-400" />
            <span className="font-medium text-slate-200">{data.fileName}</span>
            <span style={{ color: "#6b7094" }}>·</span>
            <span style={{ color: "#a855f7" }}>{data.rows.length} rows</span>
          </div>
        )}

        <button
          onClick={onExportSVG}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-semibold transition-all duration-150 active:scale-95"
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
          EXPORT SVG
        </button>

        <button
          onClick={onExportPNG}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-semibold shadow-md transition-all duration-150 active:scale-95"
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
          EXPORT PNG
        </button>
      </div>
    </header>
  );
};
