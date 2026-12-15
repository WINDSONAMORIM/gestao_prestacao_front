import { ApiResponse } from "@/types/apiResponse";

import { connection } from "@/service/connection";
import { ExcedenteAno, TendenciaPorGrupo } from "./tendencia.types";

// export const getTendencia = async (): Promise<ApiResponse<TendenciaPorGrupo[]>> => {
//   const response = await connection.get(`/tendencia`);
//   const data = response.data.data.filter((m:TendenciaPorGrupo)=>m.realizado > 0)
//   // return response.data;
//   return data;
// };

// export const getTendenciaPorGrupo = async (
//   grupoId: string,
// ): Promise<ApiResponse<TendenciaPorGrupo[]>> => {
//   const response = await connection.get(`/tendencia/${grupoId}`);
//   const data = response.data.data.filter((m:TendenciaPorGrupo)=>m.realizado > 0)
//   // return response.data;
//   return data;
// };

// export const getTendenciaPorSubGrupo = async (
//   grupoId: string,
//   subgrupoId: string,
// ): Promise<ApiResponse<TendenciaPorGrupo[]>> => {
//   const response = await connection.get(`/tendencia/${grupoId}/${subgrupoId}`);
//   return response.data;
// };

export const getVariacaoOrcadoRealizado = async (): Promise<
  ApiResponse<{ variacao: number }>
> => {
  const response = await connection.get("/financeiro/variacao");
  return response.data;
};

export const getExecucaoOrcadoRealizado = async (): Promise<
  ApiResponse<{ execucao: number }>
> => {
  const response = await connection.get("/financeiro/execucao");
  return response.data;
};

export const getTopExcedenteAnual = async (
  ano: number,
): Promise<ApiResponse<ExcedenteAno[]>> => {
  const response = await connection.get(
    `/financeiro/top-anual-excede-orcado/${ano}`,
  );
  return response.data;
};

export const getTopExcedenteAnualSubgrupo = async (
  ano: number,
  id_grupo: string,
): Promise<ApiResponse<ExcedenteAno[]>> => {
  const response = await connection.get(
    `/financeiro/top-anual-subgrupo-excede-orcado/${ano}/${id_grupo}`,
  );
  return response.data;
};

export const getTopExcedenteAnualRubrica = async (
  ano: number,
  id_grupo: string,
  id_subgrupo:string
): Promise<ApiResponse<ExcedenteAno[]>> => {
  const response = await connection.get(
    `/financeiro/top-anual-rubrica-excede-orcado/${ano}/${id_grupo}/${id_subgrupo}`,
  );
  return response.data;
};

export const getTopExcedenteMensal = async (
  ano: number,
  mes: number,
): Promise<ApiResponse<ExcedenteAno[]>> => {
  const response = await connection.get(
    `/financeiro/top-mensal-excede-orcado/${ano}/${mes}`,
  );
  return response.data;
};

export const getTopExcedenteMensalSubgrupo = async (
  ano: number,
  mes: number,
  id_grupo:string,
): Promise<ApiResponse<ExcedenteAno[]>> => {
  const response = await connection.get(
    `/financeiro/top-mensal-subgrupo-excede-orcado/${ano}/${mes}/${id_grupo}`,
  );
  return response.data;
};

export const getTopExcedenteMensalRubrica = async (
  ano: number,
  id_grupo:string,
  mes: number,
  id_subgrupo:string
): Promise<ApiResponse<ExcedenteAno[]>> => {
  const response = await connection.get(
    `/financeiro/top-mensal-rubrica-excede-orcado/${ano}/${id_grupo}/${mes}/${id_subgrupo}`,
  );
  return response.data;
};