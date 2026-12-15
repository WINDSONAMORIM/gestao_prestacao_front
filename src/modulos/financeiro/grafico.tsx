"use client";

import { SyntheticEvent, useState } from "react";
import { Box, Tabs, Tab } from "@mui/material";
import { useDrillStore } from "@/store/drillStore";
import { useFinanceiroResumo } from "@/features/resumoFinanceiro/financeiro.query";
// import { useSicap } from "@/clients/sicap/sicap.query";
// import { DocumentosSicap } from "@/clients/sicap/sicap.types";
import {
  ChartHistory,
  BudgetEvolutionChart,
  ChartBudgetMonitoring,
  // ChartInvoice,
} from "@/app/dashboard/components/charts";
import { useBudgetEvolution } from "@/features/budgetEvolution/budgetEvolution.query";
import { useHistory } from "@/features/history/use.history";

type TipoGrafico = "analise" | "evolucao" | "comparativo";

export const GraficoFinanceiro = ({
  modo,
  ano,
  mes,
}: {
  modo: "mensal" | "anual";
  ano: number;
  mes: number;
}) => {
  const { level, grupoId, subgrupoId, rubricaId } = useDrillStore();

  const [tipo, setTipo] = useState<TipoGrafico>("analise");

  const { data = [] } = useFinanceiroResumo({
    nivel: level,
    modo,
    ano,
    mes,
    grupoId,
    subgrupoId,
    rubricaId,
  });

  const { data: evolutionResponse } = useBudgetEvolution({
    level,
    ano,
    grupoId,
    subgrupoId,
    rubricaId,
  });

  const evolutionData = evolutionResponse?.data ?? [];
  console.log("evolutionData: ", evolutionData);

  // const { data: response } = useSicap(modo, ano, mes, rubricaId);
  // const dataNotas: DocumentosSicap[] = response?.data ?? [];

  const { value: history } = useHistory();
  const historyData = history?.data ?? [];

  const handleChange = (_: SyntheticEvent, value: TipoGrafico) => {
    if (value) setTipo(value);
  };
  console.log("Grafico data: ", data);
  console.log("Grafico GrupoId: ", grupoId);
  console.log("Grafico Level: ", level);

  const renderGrafico = () => {
    switch (tipo) {
      case "analise":
        return <ChartBudgetMonitoring data={data} />;
      case "evolucao":
        return <BudgetEvolutionChart data={evolutionData} />;
      case "comparativo":
        return <ChartHistory data={historyData} />;
      // default:
      // return null
    }
  };

  return (
    <Box>
      <Tabs value={tipo} onChange={handleChange} sx={{ mb: 2 }}>
        <Tab value="analise" label="Analise Orçammentaria" />
        <Tab value="evolucao" label="Evolução Mensal" />
        <Tab value="comparativo" label={`Comparativo por ${level}`} />
      </Tabs>
      {renderGrafico()}
    </Box>
  );
};
