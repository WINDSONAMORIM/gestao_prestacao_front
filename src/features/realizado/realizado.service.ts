import { connection } from "../../service/connection";
import { RealizadoTotalResponse } from "./realizado.types";

export const getTotalRealizadoAnual = async (ano: number): Promise<RealizadoTotalResponse> => {
  const response = await connection.get<RealizadoTotalResponse>(`/total-realizado-anual/${ano}`);
  return response.data;
};

export const getTotalRealizadoMensal = async (ano:number, mes:number) : Promise<RealizadoTotalResponse> => {
  const response = await connection.get<RealizadoTotalResponse>(
    `/total-realizado-mensal/${ano}/${mes}`,
  );
  return response.data;
};
