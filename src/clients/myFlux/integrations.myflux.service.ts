import { connection } from "@/service/connection";
import { ProcessoMyflux } from "./myFlux.types";
import {
  ApiResponse,
  AxiosErrorResponse,
  TableResponseApi,
} from "@/types/apiResponse";
import axios from "axios";

interface loginMyflux {
  username: string;
  password: string;
}

interface MyfluxTokenResponse {
  connected: boolean;
}

export const getTokenMyflux = async ({
  username,
  password,
}: loginMyflux): Promise<ApiResponse<MyfluxTokenResponse>> => {
  // console.log("Login Myflux: ", username, password);
  console.log("Login Myflux");
  try {
    const response = await connection.post<ApiResponse<MyfluxTokenResponse>>(
      `/myFlux-login`,
      { username, password },
    );
    console.log("Login Myflux: ",response)
    return response.data;

  } catch (error) {
    console.log("Catch Error Myflux: ",error)
    // if (axios.isAxiosError<AxiosErrorResponse>(error)) {
      // console.log("Catch Error Myflux: ",error.isAxiosError)
      // console.log("Catch Error Myflux: ",error.response?.data)
      // return {
      //   message: error.response?.data.message || "Erro ao conectar com MyFlux",
      //   statusCode: error.response?.data.statusCode || 500,
      //   success: false,
      //   data: { connected: false },
      // };
      // // console.error("Error Axios token:", error.response?.data?.message);
      // error.response?.data.data.forEach((err) => {
      //   console.log(err.message);
      // });
      // throw error.response?.data;
    // }
      const apiError = error as ApiResponse<null>;

      return {
        statusCode: apiError.statusCode ?? 500,
        success: false,
        message: apiError.message ?? "Error connecting to client",
        data: { connected: false },
      };
  }
};

export const previewTable = async (
  file: File,
): Promise<TableResponseApi<ProcessoMyflux>> => {
  const form = new FormData();
  form.append("file", file);
  const response = await connection.post<TableResponseApi<ProcessoMyflux>>(
    `/downloadProcess-preview`,
    form,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  );
  console.log("preview table", response);
  const { headers, data } = response.data;
  return { headers, data };
};

export const downloadProcess = async ( processos: ProcessoMyflux): Promise<Blob> => {
  try {
    const response = await connection.post<Blob>(`/downloadProcess`, processos, {
      responseType: "blob",
    });

    return response.data;
  } catch (err) {
    console.error(err);

    if (axios.isAxiosError(err)) {
      console.log("message", err.message);
      console.log("code", err.code);
      console.log("status", err.response?.status);
      console.log("data", err.response?.data);
    }

    throw err;
  }
};
