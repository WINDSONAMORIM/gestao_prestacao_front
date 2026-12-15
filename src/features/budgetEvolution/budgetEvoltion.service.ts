import { ApiResponse } from "@/types/apiResponse";

import { BudgetEvolution } from "./budgetEvolution.types";
import { connection } from "@/service/connection";

export const getBudgetEvolution = async (ano: number): Promise<
  ApiResponse<BudgetEvolution[]>
> => {
  const response = await connection.get(`/tendencia/${ano}`);
  console.log("getBudgetEvolution response: ", response.data);
  return response.data;
};

export const getBudgetEvolutionByGrupo = async (
  ano: number,
  grupoId: string,
): Promise<ApiResponse<BudgetEvolution[]>> => {
  const response = await connection.get(`/tendencia/${ano}/${grupoId}`);
  console.log("getBudgetEvolutionByGrupo response: ", response.data);
  return response.data;
};

export const getBudgetEvolutionBySubGrupo = async (
  ano: number,
  grupoId: string,
  subgrupoId: string | null,
): Promise<ApiResponse<BudgetEvolution[]>> => {
  const response = await connection.get(`/tendencia/${ano}/${grupoId}/${subgrupoId}`);
  console.log("getBudgetEvolutionBySubGrupo response: ", response.data);
  return response.data;
};