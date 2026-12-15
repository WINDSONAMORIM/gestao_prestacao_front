import { BudgetEvolutionChartProps } from "@/features/budgetEvolution/budgetEvolution.types";
import { TooltipTendenciaPorGrupo } from "@/modulos/financeiro/tooltip/tooltipTendenciaPorGrupo";
import { Area, AreaChart, CartesianGrid, Tooltip, XAxis, YAxis } from "recharts";

export const BudgetEvolutionChart = ({ data }: BudgetEvolutionChartProps) => {
  const chartData = data.map((item) => ({
    ...item,
    realizadoChart: item.realizado > 0 ? item.realizado : null,
  }));

  const values = data.flatMap((item) => [
    item.orcado,
    ...(item.realizado > 0 ? [item.realizado] : []),
  ]);

  const minValue = Math.min(...values);
  const maxValue = Math.max(...values);

  const minY = minValue * 0.9;
  const maxY = maxValue * 1.05;

  return (
    <AreaChart
      style={{
        width: "100%",
        maxWidth: "95%",
        maxHeight: "35vh",
        aspectRatio: 1.618,
      }}
      responsive
      data={chartData}
      margin={{ top: 10, right: 0, left: 0, bottom: 0 }}
    >
      <defs>
        <linearGradient id="gradienteOrcado" x1="0" y1="0" x2="0" y2="1">
          <stop offset="5%" stopColor="#1976d2" stopOpacity={0.8} />
          <stop offset="95%" stopColor="#1976d2" stopOpacity={0} />
        </linearGradient>

        <linearGradient id="gradienteRealizado" x1="0" y1="0" x2="0" y2="1">
          <stop offset="5%" stopColor="#00E676" stopOpacity={0.8} />
          <stop offset="95%" stopColor="#00E676" stopOpacity={0} />
        </linearGradient>
      </defs>

      <CartesianGrid strokeDasharray="3 3" vertical={false} />

      <XAxis dataKey="mes" />

      <YAxis
        width="auto"
        domain={[minY, maxY]}
        tickFormatter={(v: number) =>
          new Intl.NumberFormat("pt-BR", {
            notation: "compact",
            maximumFractionDigits: 1,
          }).format(v)
        }
      />

      <Tooltip content={<TooltipTendenciaPorGrupo />} />

      <Area
        type="monotone"
        dataKey="orcado"
        name="Orçado"
        stroke="#1976d2"
        strokeWidth={2}
        activeDot={{ stroke: "#1976d2" }}
        fillOpacity={1}
        fill="url(#gradienteOrcado)"
        isAnimationActive
        animationBegin={200}
        animationDuration={1300}
      />

      <Area
        type="monotone"
        dataKey="realizadoChart"
        name="Realizado"
        stroke="#00E676"
        strokeWidth={2}
        activeDot={{ stroke: "#00E676" }}
        fillOpacity={1}
        fill="url(#gradienteRealizado)"
        isAnimationActive
      />
    </AreaChart>
  );
};
