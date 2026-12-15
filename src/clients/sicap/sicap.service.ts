import { connection } from "@/service/connection";
import { ApiResponse, AxiosErrorResponse } from "@/types/apiResponse";
import axios from "axios";
import { ConnectionSicap, DocumentosSicap, loginSicap, ParamsDocumentosFinanceirosRubrica } from "./sicap.types";

export const connectSicap = async ({
  Login,
  Senha,
  ParceriaId,
}: loginSicap): Promise<ApiResponse<ConnectionSicap>> => {
  try {
    const response = await connection.post(`/sicap-login`, {
      Login,
      Senha,
      ParceriaId,
    });
    return response.data;
  } catch (error) {
    if (axios.isAxiosError<AxiosErrorResponse>(error)) {
      console.error("Error Axios token:", error.response?.data?.message);
      error.response?.data.data.forEach((err) => {
        console.log(err.message);
      });
      throw error.response?.data;
    }
    throw error;
  }}

  export const getStatusSicap = async():Promise<ConnectionSicap> => {
    const response = await connection.get("/sicap-status",);
    return response.data.data;}

  export const documentosFinanceirosRubrica = async (params: ParamsDocumentosFinanceirosRubrica): Promise<ApiResponse<DocumentosSicap[]>> => {
    console.log("sicap service params: ",params.mes)
    try {
      const response = await connection.post(`/sicap-documentos-financeiros-rubrica`, {
        ano: params.ano,
        mes: params.mes,
        id_rubrica: params.rubricaId
      });
      console.log("SicapService data:", response.data)
      return response.data;
    }catch (error) {
      if (axios.isAxiosError<AxiosErrorResponse>(error)) {
        console.error("Error Axios documentosFinanceirosRubrica:", error.response?.data?.message);
        error.response?.data.data.forEach((err) => {
          console.log(err.message);
        });
        throw error.response?.data;
      }
      throw error;
    }
  }

