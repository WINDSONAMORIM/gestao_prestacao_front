import { ApiResponse } from "@/types/apiResponse";

export interface HistoryItem {
  grupo: string;
  mes: number;
  total: number;
}

export type HistoryResponse = ApiResponse<HistoryItem[]>;