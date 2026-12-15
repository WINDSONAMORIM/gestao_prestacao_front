"use client";

import { Box, Card, CardContent, Typography, useTheme } from "@mui/material";

type SummaryCardProps = {
  callback: { value: number | null; loading: boolean };
  title: string;
  backgroundColor?: string;
  imageSrc?: string;
  icon?: React.ReactNode
};

export const SummaryCard = ({ callback, title, backgroundColor, imageSrc, icon }: SummaryCardProps) => {

  const { value, loading } = callback;
  const theme = useTheme();
  return (
    <Card
      sx={{
        borderRadius: "16px",
        boxShadow: 3,
        display: "flex",
        alignItems: "center",
        minHeight: 100,
      }}
    >
      {icon && (
        <Box
          sx={{
            minHeight: 100,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 40,
            color: "white",
            opacity: 0.8,
            backgroundColor: backgroundColor || "background.paper",
            p: 0.5,
          }}
        >
          {icon}
        </Box>
      )}
      <CardContent>
        <Typography variant="h6" color={theme.palette.text.primary}>
          {title}
        </Typography>

        {loading ? (
          <Typography color={theme.palette.text.primary}>Carregando...</Typography>
        ) : (
          <Typography fontWeight="bold" color={theme.palette.text.primary}>
            {value?.toLocaleString("pt-BR", {
              style: "currency",
              currency: "BRL",
            })}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
};
