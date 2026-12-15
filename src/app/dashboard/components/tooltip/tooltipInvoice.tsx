import { DocumentosSicap } from "@/clients/sicap/sicap.types";
import { Box, Typography, useTheme } from "@mui/material";

interface TooltipProps {
  active?: boolean;
  payload?: {
    payload: DocumentosSicap;
  }[];
}

export const TooltipInvoice = ({ active, payload }: TooltipProps) => {
  const theme = useTheme();
  if (active && payload && payload.length) {
    const item = payload[0].payload;
    return (
          <Box
        sx={{
          background: "rgba(255,255,255,0.9)",
          padding: 1,
          border: "2px solid rgba(1,34,68,0.5)",
          borderRadius: "8px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.5)",
          maxWidth: 250,
        }}
      >
        <Typography
          variant="overline"
          sx={{
            color: theme.palette.text.primary,
            padding: 1,
            display: "block", 
            whiteSpace: "normal",
            lineHeight: 1.2,
            textAlign: "center",
            fontWeight: "bold"
          }}
        >
          {item.Fornecedor}
        </Typography>
        <Box
          sx={{
            backgroundColor: theme.palette.primary.main,
            borderRadius: 1.5,
            padding: 1,
            mb: 1,
            boxShadow: "0 2px 6px rgba(0, 0, 0, 0.5)",
          }}
        >
          <Typography
            variant="body1"
            sx={{ color: "#fff", textAlign: "center" }}
          >
            {item.Valor?.toLocaleString("pt-BR", {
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
