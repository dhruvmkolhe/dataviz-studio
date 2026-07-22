import React from "react";
import type { ParsedData } from "../../types";

interface DataPreviewTableProps {
  data: ParsedData;
}

export const DataPreviewTable: React.FC<DataPreviewTableProps> = ({ data }) => {
  if (!data || !data.rows || data.rows.length === 0) return null;

  return (
    <div
      className="rounded-xl overflow-hidden shrink-0"
      style={{
        background: "#0d0f1c",
        border: "1px solid rgba(124,58,237,0.18)",
        maxHeight: "160px",
      }}
    >
      <div className="overflow-auto h-full" style={{ scrollbarWidth: "none" }}>
        <table className="w-full text-xs" style={{ fontFamily: "'DM Mono', monospace", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid rgba(124,58,237,0.2)" }}>
              {data.headers.map((h) => (
                <th
                  key={h}
                  className="px-4 py-2.5 text-left font-semibold whitespace-nowrap"
                  style={{
                    color: "#a855f7",
                    background: "#07080f",
                    position: "sticky",
                    top: 0,
                    letterSpacing: "0.06em",
                    zIndex: 1,
                  }}
                >
                  {h.toUpperCase()}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.rows.slice(0, 8).map((row, i) => (
              <tr
                key={i}
                style={{ borderBottom: "1px solid rgba(124,58,237,0.06)" }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(124,58,237,0.07)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
              >
                {data.headers.map((h) => (
                  <td
                    key={h}
                    className="px-4 py-2 whitespace-nowrap"
                    style={{ color: typeof row[h] === "number" ? "#e8eaf2" : "#8b92b6" }}
                  >
                    {typeof row[h] === "number" ? (row[h] as number).toLocaleString() : String(row[h])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
