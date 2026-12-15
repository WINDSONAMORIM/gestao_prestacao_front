import { createTheme } from "@mui/material/styles";

export const getTheme = (mode: "light" | "dark") =>
  createTheme({
    palette: {
      mode,
      primary: {
        main: mode === "light" ? "#012244" : "#00152e",
      },
      secondary: {
        main: mode === "light" ? "#1976d2" : "#1976d2",
      },
      orcado: {
        main: "#0081A8",
        light: "#B8DAF7",
      },
      realizado: {
        main: "#5E9134",
        light: "#c7DAB6",
      },
      chart: {
        colors: [
          "#2563EB",
          "#7C3AED",
          "#059669",
          "#D97706",
          "#DC2626",
          "#0891B2",
          "#4F46E5",
          "#7C5C4B",
        ],
      },
      background: {
        default: mode === "light" ? "#f5f5f5" : "#121212",
        paper: mode === "light" ? "#ffffff" : "#1e1e1e",
      },
      text: {
        primary: mode === "light" ? "#000000" : "#ffffff",
        secondary: mode === "light" ? "#666666" : "#bbbbbb",
        onCard: mode === "light" ? "#ffffff" : "#000000",
      },
    },
    typography: {
      fontFamily: "Roboto, Arial, sans-serif",
      allVariants: {
        color: mode === "light" ? "#000000" : "#ffffff",
      },
    },
  });
