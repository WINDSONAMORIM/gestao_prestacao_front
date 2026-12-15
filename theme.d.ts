import { PaletteOptions } from "@mui/material/styles";

declare module "@mui/material/styles" {
  interface Palette {
    orcado: Palette["primary"];
    realizado: Palette["primary"];
    chart: {
      colors: string[];
    };
  }
  interface PaletteOptions {
    orcado?: PaletteOptions["primary"];
    realizado?: PaletteOptions["primary"];
    chart?: {
      colors?: string[];
    };
  }
  interface TypeText{
    onCard: string;
  }

}
