"use client";

import { useState } from "react";

import {
  Box,
  Checkbox,
  FormControlLabel,
  Stack,
  Typography,
  Paper,
  useTheme,
  Divider,
} from "@mui/material";

import {
  Area,
  AreaChart,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { abreviaTexto } from "@/shared/abreviarTexto";

interface HistoryItem {
  grupo: string;
  mes: number;
  total: number;
}

const meses: Record<number, string> = {
  1: "Jan",
  2: "Fev",
  3: "Mar",
  4: "Abr",
  5: "Mai",
  6: "Jun",
  7: "Jul",
  8: "Ago",
  9: "Set",
  10: "Out",
  11: "Nov",
  12: "Dez",
};

interface ChartHistoryProps {
  data: HistoryItem[];
}


interface TooltipTendenciaProps {
  active?: boolean;
  payload?: {
    payload: Record<string, number>;
  }[];
  label?: string | number;

  gruposSelecionados: string[];
  grupos: string[];
}

const formatarMoeda = (valor: number) =>
  valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

const TooltipTendencia = ({
  active,
  payload,
  label,
  gruposSelecionados,
  grupos,
}: TooltipTendenciaProps) => {
  const theme = useTheme();
  const chartColors = theme.palette.chart.colors;

  if (!active || !payload?.length) return null;

  const item = payload[0].payload;

  const gruposTooltip = Object.entries(item)
    .filter(
      ([grupo, valor]) =>
        grupo !== "mes" &&
        typeof valor === "number" &&
        gruposSelecionados.includes(grupo),
    )
    .sort(([, valorA], [, valorB]) => valorB - valorA);

  return (
    <Box
      sx={{
        bgcolor: "background.paper",
        border: `1px solid ${theme.palette.divider}`,
        borderRadius: 2,
        boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
        p: 1.5,
        minWidth: 280,
      }}
    >
      <Typography
        variant="subtitle2"
        sx={{
          fontWeight: 700,
          color: "text.primary",
          mb: 1,
        }}
      >
        {meses[Number(label)] ?? label}
      </Typography>

      <Divider sx={{ mb: 1 }} />

      {gruposTooltip.map(([grupo, valor]) => {
        // Mesmo índice usado pelas Areas
        const index = grupos.indexOf(grupo);

        const cor =
          chartColors[index % chartColors.length] ??
          theme.palette.text.secondary;

        return (
          <Box
            key={grupo}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              px: 0.5,
              py: 0.6,
              borderRadius: 1,

              "&:hover": {
                bgcolor: "action.hover",
              },
            }}
          >
            {/* Indicador -o- */}
            <Box
              sx={{
                position: "relative",
                width: 28,
                height: 12,
                flexShrink: 0,
              }}
            >
              {/* Linha */}
              <Box
                sx={{
                  position: "absolute",
                  top: "50%",
                  left: 0,
                  right: 0,
                  height: 2,
                  bgcolor: cor,
                  transform: "translateY(-50%)",
                  borderRadius: 1,
                }}
              />

              {/* Bolinha */}
              <Box
                sx={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  width: 8,
                  height: 8,
                  bgcolor: "background.paper",
                  border: `2px solid ${cor}`,
                  borderRadius: "50%",
                  transform: "translate(-50%, -50%)",
                }}
              />
            </Box>

            <Typography
              variant="body2"
              sx={{
                color: "text.secondary",
                fontSize: 12,
                flex: 1,
              }}
            >
              {grupo}
            </Typography>

            <Typography
              variant="body2"
              sx={{
                color: "text.primary",
                fontWeight: 600,
                fontSize: 12,
                whiteSpace: "nowrap",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {formatarMoeda(valor)}
            </Typography>
          </Box>
        );
      })}
    </Box>
  );
};



export const ChartHistory = ({ data }: ChartHistoryProps) => {

  const theme = useTheme();
  const chartColors = theme.palette.chart.colors

  const grupos = [...new Set(data.map((item) => abreviaTexto(item.grupo)))];

  const [gruposSelecionados, setGruposSelecionados] = useState<string[]>(grupos);

  const handleGrupo = (grupo: string) => {
    setGruposSelecionados((atual) =>
      atual.includes(grupo)
        ? atual.filter((item) => item !== grupo)
        : [...atual, grupo],
    );
  };

  const chartData = (() => {
    const result: Record<number, Record<string, number>> = {};

    data.forEach((item) => {
      if (!result[item.mes]) {
        result[item.mes] = {
          mes: item.mes,
        };
      }

      const grupoAbreviado = abreviaTexto(item.grupo);

      result[item.mes][grupoAbreviado] = item.total;
    });

    return Object.values(result);
  })();

  const valoresSelecionados = chartData.flatMap((item) => 
    gruposSelecionados
    .map((grupo) => item[grupo])
    .filter((value): value is number => typeof value === "number"),
  );

  const minSelecionado =
    valoresSelecionados.length > 0 ? Math.min(...valoresSelecionados) : 0;

  const maxSelecionado =
    valoresSelecionados.length > 0 ? Math.max(...valoresSelecionados) : 1;

  const rangeSelecionado = maxSelecionado - minSelecionado;

  const ribbonThickness =
    rangeSelecionado > 0
      ? rangeSelecionado * 0.007
      : Math.max(maxSelecionado * 0.007, 1);

  const domainY: [number, number] = (() => {
    if (!valoresSelecionados.length) {
      return [0, 1];
    }

    const min = minSelecionado - ribbonThickness;

    const max = maxSelecionado + ribbonThickness;

    const range = max - min;

    const padding = range > 0 ? range * 0.08 : max * 0.08;

    return [Math.max(0, min - padding), max + padding];
  })();

  return (
    <Box
      sx={{
        display: "flex",
        width: "100%",
        height: 310,
        gap: 2,
        backgroundColor: "#f8fafc",
        borderRadius: "16px",
        border: "1px solid #f1f5f9",
      }}
    >
        <AreaChart
          responsive
          data={chartData}
          style={{
            width: "100%",
            height: "100%",
          }}
          margin={{
            top: 25,
            right: 15,
            left: 5,
            bottom: 10,
          }}
        >
          <defs>
            {grupos.map((grupo, index) => (
              <linearGradient
                key={grupo}
                id={`ribbon-${index}`}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#ffffff" stopOpacity={0.65} />

                <stop
                  offset="18%"
                  stopColor={chartColors?.[index]}
                  stopOpacity={0.95}
                />

                <stop
                  offset="65%"
                  stopColor={chartColors?.[index]}
                  stopOpacity={0.7}
                />

                <stop
                  offset="100%"
                  stopColor={chartColors?.[index]}
                  stopOpacity={0.3}
                />
              </linearGradient>
            ))}

            <filter
              id="ribbonShadow"
              x="-20%"
              y="-30%"
              width="150%"
              height="170%"
            >
              <feDropShadow
                dx="0"
                dy="3"
                stdDeviation="2"
                floodColor="#000"
                floodOpacity="0.18"
              />
            </filter>
          </defs>

          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke={theme.palette.divider}
            strokeOpacity={0.6}
          />

          <XAxis
            dataKey="mes"
            tickFormatter={(mes) => meses[Number(mes)] ?? mes}
            axisLine={false}
            tickLine={false}
            dy={8}
            tick={{
              fill: theme.palette.text.secondary,
              fontSize: 12,
              fontWeight: 500,
            }}
          />

          <YAxis
            width={65}
            domain={domainY}
            axisLine={false}
            tickLine={false}
            tick={{
              fill: theme.palette.text.secondary,
              fontSize: 11,
            }}
            tickFormatter={(value) =>
              new Intl.NumberFormat("pt-BR", {
                notation: "compact",
                maximumFractionDigits: 1,
              }).format(value)
            }
          />

          <Tooltip
            cursor={{
              stroke: theme.palette.text.secondary,
              strokeWidth: 1,
              strokeDasharray: "4 4",
              strokeOpacity: 0.3,
            }}
            content={
              <TooltipTendencia
                gruposSelecionados={gruposSelecionados}
                grupos={grupos}
              />
            }
          />

          {gruposSelecionados.map((grupo) => {
            const index = grupos.indexOf(grupo);
            return (
              <Area
                key={grupo}
                type="monotone"
                dataKey={(item) => {
                  const valor = item[grupo];

                  if (typeof valor !== "number") {
                    return null;
                  }

                  return [
                    Math.max(0, valor - ribbonThickness),
                    valor + ribbonThickness,
                  ];
                }}
                name={grupo}
                stroke={chartColors?.[index]}
                strokeWidth={1.5}
                strokeOpacity={0.9}
                fill={`url(#ribbon-${index})`}
                fillOpacity={1}
                filter="url(#ribbonShadow)"
                dot={{
                  r: 3.5,
                  fill: chartColors?.[index],
                  stroke: theme.palette.background.paper,
                  strokeWidth: 2,
                }}
                activeDot={{
                  r: 5,
                  fill: chartColors?.[index],
                  stroke: theme.palette.background.paper,
                  strokeWidth: 2,
                }}
                connectNulls
                isAnimationActive
                animationDuration={900}
              />
            );
          })}
        </AreaChart>

      <Paper
      elevation={8}
        sx={{
          width: "20%",
          height: "100%",
          flexShrink: 0,
          p: 1.5,
        }}
      >
        <Typography
          variant="subtitle2"
          textAlign="center"
          sx={{
            fontWeight: 700,
          }}
        >
          Grupos
        </Typography>

        <Stack spacing={0.5}>
          {grupos.map((grupo, index) => {
            const selecionado = gruposSelecionados.includes(grupo);

            return (
              <FormControlLabel
                key={grupo}
                sx={{
                  m: 0,
                  minHeight: 30,
                  alignItems: "center",
                  borderRadius: 1,
                  bgcolor: selecionado ? "action.selected" : "transparent",
                  "&:hover": {
                    bgcolor: "action.hover",
                  },

                  "& .MuiFormControlLabel-label": {
                    flex: 1,
                  },
                }}
                control={
                  <Checkbox
                    size="small"
                    checked={selecionado}
                    onChange={() => handleGrupo(grupo)}
                    sx={{
                      color: chartColors?.[index],
                      p: 0.5,
                      mr: 0.5,

                      "&.Mui-checked": {
                        color: chartColors?.[index],
                      },
                    }}
                  />
                }
                label={
                  <Typography
                    variant="caption"
                    sx={{
                      fontWeight: selecionado ? 700 : 400,
                      lineHeight: 1.2,
                    }}
                  >
                    {abreviaTexto(grupo)}
                  </Typography>
                }
              />
            );
          })}
        </Stack>
      </Paper>
    </Box>
  );
};
