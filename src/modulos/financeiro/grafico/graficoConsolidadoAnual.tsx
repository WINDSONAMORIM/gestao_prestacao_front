"use client";

import { ResumoUI } from "@/features/resumoFinanceiro/financeiro.types";
import { abreviaTexto } from "@/shared/abreviarTexto";
import { useTheme } from "@mui/material";
import {
  Bar,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from "recharts";
import { TooltipConsolidadoAnual } from "../tooltip/tooltipConsolidadoAnual";

function TickComQuebraDeLinha({
  x = 0,
  y = 0,
  payload,
}: {
  x?: number;
  y?: number;
  payload?: {
    value?: string | number;
  };
}) {
  const texto = String(payload?.value ?? "");
  
  // const linhas = texto.match(/.{1,18}(?:\s+|$)/g) ?? [texto];
  // const linhas = textoAbreviado.length > 15 ? textoAbreviado.split(" ") :[textoAbreviado];
  const textoAbreviado = abreviaTexto(texto); 
    const palavras = textoAbreviado.split(" ");

    const linhas: string[] = [];
    let linhaAtual = "";

    palavras.forEach((palavra) => {
      const novaLinha = linhaAtual ? `${linhaAtual} ${palavra}` : palavra;

      // Limite aproximado de caracteres por linha
      if (novaLinha.length <= 18) {
        linhaAtual = novaLinha;
      } else {
        if (linhaAtual) {
          linhas.push(linhaAtual);
        }

        linhaAtual = palavra;
      }
    });

    if (linhaAtual) {
      linhas.push(linhaAtual);
    }


  return (
    <g>
      <text x={x} y={y} textAnchor="middle" fill="#666" fontSize={10}>
        {linhas.map((linha, index) => (
          <tspan key={`${linha}-${index}`} x={x} dy={16} >
            {linha.trim()}
          </tspan>
        ))}
      </text>
    </g>
  );
};

export function GraficoFinanceiroConsolidado({ data }: { data: ResumoUI[] }) {
  console.log("data Grafico Consolidado: ", data);
  const theme = useTheme();

  const dataComPercentual = data.map((item) => ({
    ...item,
    percentual: item.orcado ? (item.realizado / item.orcado) * 100 : 0,
  }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <ComposedChart data={dataComPercentual} margin={{top: 10, right:20, left:10, bottom:70 }}>
        <XAxis dataKey="descricao" tick={<TickComQuebraDeLinha />} interval={0} height={30} />

        <Tooltip content={<TooltipConsolidadoAnual />}/>

        <Bar dataKey="orcado" fill={theme.palette.orcado.main} />
        <Bar dataKey="realizado" fill={theme.palette.realizado.main} />

        <Line
          type="monotone"
          dataKey="percentual"
          stroke={theme.palette.success.main}
          strokeWidth={2}
        />
      </ComposedChart>
    </ResponsiveContainer>
  );
}
