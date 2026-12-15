import { ResumoPorGrupo } from "@/features/resumoFinanceiro/financeiro.types";
import { Box, Typography, useTheme } from "@mui/material";
interface TendenciaTooltipItem {
  mes: string;
  realizado: number;
  orcado: number;
}

interface TooltipProps {
  active?: boolean;
  payload?: {
    payload: TendenciaTooltipItem;
  }[];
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

export const TooltipTendenciaPorGrupo = ({ active, payload }: TooltipProps) => {
  const theme = useTheme();
  if (!active || !payload || payload.length === 0) return null;

  const item = payload[0].payload;

    return (
      <Box
        sx={{
          background: "rgba(211,211,211,0.5)",
          padding: 1,
          borderRadius: "8px",
          boxShadow: "0 2px 6px rgba(0, 0, 0, 0.5)",
        }}
      >
        <Typography
          variant="overline"
          sx={{ color: theme.palette.text.primary, padding: 1 }}
        >
          {meses[parseInt(item.mes)]}
        </Typography>
        <Box
          sx={{
            backgroundColor: theme.palette.orcado.main,
            borderRadius: 1.5,
            padding: 1,
            mb: 1,
            boxShadow: "0 2px 6px rgba(0, 0, 0, 0.5)",
          }}
        >
          <Typography variant="body1" sx={{ color: theme.palette.text.onCard }}>
            Orçado:{" "}
            {item.orcado?.toLocaleString("pt-BR", {
              style: "currency",
              currency: "BRL",
            })}
          </Typography>
        </Box>
        <Box
          sx={{
            backgroundColor: theme.palette.realizado.main,
            borderRadius: 1.5,
            padding: 1,
            mb: 1,
            boxShadow: "0 2px 6px rgba(0, 0, 0, 0.5)",
          }}
        >
          <Typography variant="body1" sx={{ color: theme.palette.text.onCard }}>
            Realizado:{" "}
            {item.realizado?.toLocaleString("pt-BR", {
              style: "currency",
              currency: "BRL",
            })}
          </Typography>
        </Box>
      </Box>
    );
  }