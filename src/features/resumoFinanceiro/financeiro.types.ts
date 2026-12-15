import { ApiResponse } from "@/types/apiResponse";

export interface ResumoPorGrupo {
  id_grupo: string;
  descricao: string;
  orcado: number;
  realizadoWebsass: number;
  realizadoSicap: number;
}
export interface ResumoPorSubGrupo extends ResumoPorGrupo {
  id_subgrupo: string;
}

export interface ResumoPorRubrica extends ResumoPorSubGrupo {
  id_rubrica: string;
}

export interface ResumoUI extends ResumoPorGrupo{
  id_subgrupo?: string;
  id_rubrica?: string;
  variacao: number;
  ui: FinanceiroUI;
}

export interface ResumoAnualPorRubrica {
  ano: number;
  id_grupo: string;
  id_subgrupo: string;
}

export interface ResumoMensalPorRubrica {
  ano: number;
  mes: number;
  id_grupo: string;
  id_subgrupo: string;
}

export interface FinanceiroUI{
  color?: string;
  icon?: string;
}

export type ResumoPorGrupoResponse = ApiResponse<ResumoPorGrupo[]>;
export type ResumoAnualPorRubricaResponse = ApiResponse<ResumoAnualPorRubrica[]>;
export type ResumoMensalPorRubricaResponse = ApiResponse<ResumoMensalPorRubrica[]>;
