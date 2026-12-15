export interface BudgetEvolution {
  grupo: string;
  mes: number;
  orcado: number;
  realizado: number;
}

export interface BudgetEvolutionChartProps {
  data: BudgetEvolution[];
}