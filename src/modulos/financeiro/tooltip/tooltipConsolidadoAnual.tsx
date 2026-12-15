import { Box, Typography, useTheme } from "@mui/material";

interface ResumoTooltipItem {
  id: string;
  descricao: string;
  orcado: number;
  realizadoWebsass: number;
  percentual: number;
}

interface TooltipProps {
  active?: boolean;
  payload?: {
    payload: ResumoTooltipItem;
  }[];
}

export const TooltipConsolidadoAnual = ({ active, payload }: TooltipProps) => {
    const theme = useTheme();
  if (active && payload && payload.length) {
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
        <Typography variant="overline" sx={{ color: theme.palette.text.primary, padding:1 }}>
          {item.descricao}
        </Typography>
        <Box
          sx={{
            backgroundColor: theme.palette.orcado.main,
            borderRadius: 1.5,
            padding: 1,
            mb:1,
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
            boxShadow: "0 2px 6px rgba(0, 0, 0, 0.5)",
          }}
        >
          <Typography variant="body1" sx={{ color: theme.palette.text.onCard }}>
            Realizado:{" "}
            {item.realizadoWebsass?.toLocaleString("pt-BR", {
              style: "currency",
              currency: "BRL",
            })}
          </Typography>
        </Box>
      </Box>
    );
  }

  return null;
};