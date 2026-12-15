"use client";

import { ResumoUI } from "@/features/resumoFinanceiro/financeiro.types";
import { TooltipConsolidadoAnual } from "@/modulos/financeiro/tooltip/tooltipConsolidadoAnual";
import { useTheme } from "@mui/material";
import {
  Bar,
  ComposedChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
  BarShapeProps,
} from "recharts";

const Custom3DBar = (props: BarShapeProps) => {
  const { x, y, width, height, fill } = props;
  if (
    x === undefined ||
    y === undefined ||
    width === undefined ||
    height === undefined ||
    fill === undefined
  ) {
    return null;
  }

  const depth = 8;
  const topColor = "#ffffff";
  const rightFaceColor = "rgba(0, 0, 0, 0.12)";
  return (
    <g>
      <rect x={x} y={y} width={width} height={height} fill={fill} />
      <path
        d={`M ${x + width} ${y} 
            L ${x + width + depth} ${y - depth} 
            L ${x + width + depth} ${y + height - depth} 
            L ${x + width} ${y + height} Z`}
        fill={rightFaceColor}
      />
      <path
        d={`M ${x} ${y} 
            L ${x + depth} ${y - depth} 
            L ${x + width + depth} ${y - depth} 
            L ${x + width} ${y} Z`}
        fill={topColor}
        opacity={0.45}
      />
    </g>
  );
};

export function ChartBudgetMonitoring({ data }: { data: ResumoUI[] }) {
  const theme = useTheme();

  return (
    <div
      style={{
        backgroundColor: "#f8fafc",
        padding: "24px 16px 12px 16px",
        borderRadius: "16px",
        border: "1px solid #f1f5f9",
      }}
    >
      <ResponsiveContainer width="100%" height={250}>
        <ComposedChart
          data={data}
          margin={{ top: 25, right: 30, bottom: 10, left: 10 }}
        >
          <defs>
            <linearGradient id="gradOrcado3D" x1="0" y1="1" x2="0" y2="0">
              <stop
                offset="0%"
                stopColor={theme.palette.orcado.dark || "#1d4ed8"}
              />
              <stop offset="100%" stopColor={theme.palette.orcado.main} />
            </linearGradient>

            <linearGradient id="gradRealizado3D" x1="0" y1="1" x2="0" y2="0">
              <stop
                offset="0%"
                stopColor={theme.palette.realizado.dark || "#15803d"}
              />
              <stop offset="100%" stopColor={theme.palette.realizado.main} />
            </linearGradient>
          </defs>

          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="#e2e8f0"
          />

          <XAxis
            dataKey="descricao"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#64748b", fontSize: 11, fontWeight: 600 }}
            dy={10}
          />

          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#94a3b8", fontSize: 11 }}
          />
          <Tooltip content={<TooltipConsolidadoAnual />} />

          <Bar
            dataKey="orcado"
            fill="url(#gradOrcado3D)"
            shape={Custom3DBar}
            barSize={22}
          />

          <Bar
            dataKey="realizadoWebsass"
            fill="url(#gradRealizado3D)"
            shape={Custom3DBar}
            barSize={22}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}