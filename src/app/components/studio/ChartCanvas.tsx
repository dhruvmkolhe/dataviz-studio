import React from "react";
import {
  BarChart,
  Bar,
  LineChart as ReLineChart,
  Line,
  AreaChart as ReAreaChart,
  Area,
  PieChart as RePieChart,
  Pie,
  Cell,
  ScatterChart as ReScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import type { ChartType, ParsedData } from "../../types";
import { CHART_COLORS, numericHeaders } from "../../types";

interface ChartCanvasProps {
  data: ParsedData;
  chartType: ChartType;
  xKey: string;
  yKeys: string[];
}

const tooltipStyle: React.CSSProperties = {
  backgroundColor: "#131629",
  border: "1px solid rgba(168,85,247,0.5)",
  borderRadius: "8px",
  color: "#ffffff",
  fontFamily: "'DM Mono', monospace",
  fontSize: "12px",
  boxShadow: "0 8px 32px rgba(0,0,0,0.8)",
  padding: "8px 12px",
};

const itemStyle: React.CSSProperties = {
  color: "#ffffff",
  fontFamily: "'DM Mono', monospace",
  fontSize: "12px",
  fontWeight: 600,
  padding: "2px 0",
};

const labelStyle: React.CSSProperties = {
  color: "#c084fc",
  fontFamily: "'DM Mono', monospace",
  fontSize: "12px",
  fontWeight: 700,
  marginBottom: "4px",
};

export const ChartCanvas: React.FC<ChartCanvasProps> = ({ data, chartType, xKey, yKeys }) => {
  if (!data || data.rows.length === 0) return null;

  // 1. BAR CHART
  if (chartType === "bar") {
    return (
      <ResponsiveContainer width="100%" height="100%" minHeight={280}>
        <BarChart data={data.rows} margin={{ top: 12, right: 24, left: 12, bottom: 12 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(124,58,237,0.12)" />
          <XAxis
            dataKey={xKey}
            interval="preserveStartEnd"
            tick={{ fill: "#8b92b6", fontSize: 11, fontFamily: "'DM Mono', monospace" }}
            axisLine={{ stroke: "rgba(124,58,237,0.25)" }}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "#8b92b6", fontSize: 11, fontFamily: "'DM Mono', monospace" }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip contentStyle={tooltipStyle} itemStyle={itemStyle} labelStyle={labelStyle} cursor={{ fill: "rgba(124,58,237,0.12)" }} />
          <Legend wrapperStyle={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: "#a8adc4" }} />
          {yKeys.map((key, i) => (
            <Bar
              key={key}
              dataKey={key}
              fill={CHART_COLORS[i % CHART_COLORS.length]}
              radius={[4, 4, 0, 0]}
              maxBarSize={48}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    );
  }

  // 2. STACKED BAR CHART
  if (chartType === "stackedBar") {
    return (
      <ResponsiveContainer width="100%" height="100%" minHeight={280}>
        <BarChart data={data.rows} margin={{ top: 12, right: 24, left: 12, bottom: 12 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(124,58,237,0.12)" />
          <XAxis
            dataKey={xKey}
            interval="preserveStartEnd"
            tick={{ fill: "#8b92b6", fontSize: 11, fontFamily: "'DM Mono', monospace" }}
            axisLine={{ stroke: "rgba(124,58,237,0.25)" }}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "#8b92b6", fontSize: 11, fontFamily: "'DM Mono', monospace" }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip contentStyle={tooltipStyle} itemStyle={itemStyle} labelStyle={labelStyle} cursor={{ fill: "rgba(124,58,237,0.12)" }} />
          <Legend wrapperStyle={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: "#a8adc4" }} />
          {yKeys.map((key, i) => (
            <Bar
              key={key}
              dataKey={key}
              stackId="a"
              fill={CHART_COLORS[i % CHART_COLORS.length]}
              radius={i === yKeys.length - 1 ? [4, 4, 0, 0] : [0, 0, 0, 0]}
              maxBarSize={56}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    );
  }

  // 3. LINE CHART
  if (chartType === "line") {
    return (
      <ResponsiveContainer width="100%" height="100%" minHeight={280}>
        <ReLineChart data={data.rows} margin={{ top: 12, right: 24, left: 12, bottom: 12 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(124,58,237,0.12)" />
          <XAxis
            dataKey={xKey}
            interval="preserveStartEnd"
            tick={{ fill: "#8b92b6", fontSize: 11, fontFamily: "'DM Mono', monospace" }}
            axisLine={{ stroke: "rgba(124,58,237,0.25)" }}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "#8b92b6", fontSize: 11, fontFamily: "'DM Mono', monospace" }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip contentStyle={tooltipStyle} itemStyle={itemStyle} labelStyle={labelStyle} />
          <Legend wrapperStyle={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: "#a8adc4" }} />
          {yKeys.map((key, i) => (
            <Line
              key={key}
              type="monotone"
              dataKey={key}
              stroke={CHART_COLORS[i % CHART_COLORS.length]}
              strokeWidth={2.5}
              dot={{ r: 4, fill: CHART_COLORS[i % CHART_COLORS.length], strokeWidth: 0 }}
              activeDot={{ r: 6, stroke: "#ffffff", strokeWidth: 2 }}
            />
          ))}
        </ReLineChart>
      </ResponsiveContainer>
    );
  }

  // 4. AREA CHART
  if (chartType === "area") {
    return (
      <ResponsiveContainer width="100%" height="100%" minHeight={280}>
        <ReAreaChart data={data.rows} margin={{ top: 12, right: 24, left: 12, bottom: 12 }}>
          <defs>
            {yKeys.map((key, i) => {
              const color = CHART_COLORS[i % CHART_COLORS.length];
              return (
                <linearGradient key={key} id={`colorGrad-${i}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={color} stopOpacity={0.4} />
                  <stop offset="95%" stopColor={color} stopOpacity={0.0} />
                </linearGradient>
              );
            })}
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(124,58,237,0.12)" />
          <XAxis
            dataKey={xKey}
            interval="preserveStartEnd"
            tick={{ fill: "#8b92b6", fontSize: 11, fontFamily: "'DM Mono', monospace" }}
            axisLine={{ stroke: "rgba(124,58,237,0.25)" }}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "#8b92b6", fontSize: 11, fontFamily: "'DM Mono', monospace" }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip contentStyle={tooltipStyle} itemStyle={itemStyle} labelStyle={labelStyle} />
          <Legend wrapperStyle={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: "#a8adc4" }} />
          {yKeys.map((key, i) => (
            <Area
              key={key}
              type="monotone"
              dataKey={key}
              stroke={CHART_COLORS[i % CHART_COLORS.length]}
              fillOpacity={1}
              fill={`url(#colorGrad-${i})`}
              strokeWidth={2}
            />
          ))}
        </ReAreaChart>
      </ResponsiveContainer>
    );
  }

  // 5. PIE CHART
  if (chartType === "pie") {
    const pieKey = yKeys[0] ?? data.headers[1];
    return (
      <ResponsiveContainer width="100%" height="100%" minHeight={280}>
        <RePieChart>
          <Pie
            data={data.rows}
            dataKey={pieKey}
            nameKey={xKey}
            cx="50%"
            cy="50%"
            outerRadius="65%"
            paddingAngle={3}
            label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
            labelLine={{ stroke: "rgba(124,58,237,0.35)" }}
          >
            {data.rows.map((_, i) => (
              <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} stroke="rgba(13,15,28,0.8)" strokeWidth={2} />
            ))}
          </Pie>
          <Tooltip contentStyle={tooltipStyle} itemStyle={itemStyle} labelStyle={labelStyle} />
          <Legend wrapperStyle={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: "#a8adc4" }} />
        </RePieChart>
      </ResponsiveContainer>
    );
  }

  // 6. DONUT CHART
  if (chartType === "donut") {
    const donutKey = yKeys[0] ?? data.headers[1];
    return (
      <ResponsiveContainer width="100%" height="100%" minHeight={280}>
        <RePieChart>
          <Pie
            data={data.rows}
            dataKey={donutKey}
            nameKey={xKey}
            cx="50%"
            cy="50%"
            innerRadius="42%"
            outerRadius="68%"
            paddingAngle={4}
            label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
            labelLine={{ stroke: "rgba(124,58,237,0.35)" }}
          >
            {data.rows.map((_, i) => (
              <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} stroke="rgba(13,15,28,0.8)" strokeWidth={2} />
            ))}
          </Pie>
          <Tooltip contentStyle={tooltipStyle} itemStyle={itemStyle} labelStyle={labelStyle} />
          <Legend wrapperStyle={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: "#a8adc4" }} />
        </RePieChart>
      </ResponsiveContainer>
    );
  }

  // 7. SCATTER PLOT
  if (chartType === "scatter") {
    const nums = numericHeaders(data);
    const xNum = nums[0] ?? data.headers[0];
    const yNum = yKeys[0] ?? nums[1] ?? data.headers[1];
    return (
      <ResponsiveContainer width="100%" height="100%" minHeight={280}>
        <ReScatterChart margin={{ top: 12, right: 24, left: 12, bottom: 12 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(124,58,237,0.12)" />
          <XAxis
            dataKey={xNum}
            name={xNum}
            tick={{ fill: "#8b92b6", fontSize: 11, fontFamily: "'DM Mono', monospace" }}
            axisLine={{ stroke: "rgba(124,58,237,0.25)" }}
            tickLine={false}
          />
          <YAxis
            dataKey={yNum}
            name={yNum}
            tick={{ fill: "#8b92b6", fontSize: 11, fontFamily: "'DM Mono', monospace" }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip contentStyle={tooltipStyle} itemStyle={itemStyle} labelStyle={labelStyle} cursor={{ strokeDasharray: "3 3", stroke: "rgba(124,58,237,0.3)" }} />
          <Scatter name={`${xNum} vs ${yNum}`} data={data.rows} fill="#7c3aed" opacity={0.85} />
        </ReScatterChart>
      </ResponsiveContainer>
    );
  }

  return null;
};
