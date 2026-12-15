import { useQuery } from "@tanstack/react-query";
import {
  getResumoAnualPorGrupo,
  getResumoMensalPorGrupo,
  getResumoAnualPorSubGrupo,
  getResumoMensalPorSubgrupo,
  getResumoAnualPorRubrica,
  getResumoMensalPorRubrica,
} from "./financeiro.service";
import { mapResumo } from "./financeiro.mapper";
import { useTheme } from "@mui/material";
import { ResumoPorGrupo } from "./financeiro.types";
// import { documentosFinanceirosRubrica } from "@/clients/sicap/sicap.service";

type Nivel = "consolidado" | "grupo" | "subgrupo" | "rubrica" | "notas";

interface Params {
  nivel: Nivel;
  modo: "mensal" | "anual";
  ano: number;
  mes?: number;
  grupoId?: string | null;
  subgrupoId?: string | null;
  rubricaId?: string | null;
}

export const useFinanceiroResumo = ({
  nivel,
  modo,
  ano,
  mes,
  grupoId,
  subgrupoId,
  rubricaId,
}: Params) => {
  const theme = useTheme();

  const mesQuery = modo === "mensal" ? mes : undefined;

  return useQuery({
    queryKey: [
      "financeiro",
      nivel,
      modo,
      ano,
      mesQuery,
      grupoId,
      subgrupoId,
      rubricaId,
    ],

    queryFn: async () => {
      const result = await fetchSummaryFinancial({
        nivel,
        modo,
        ano,
        mes,
        grupoId,
        subgrupoId,
      });
      return result.map((item) => mapResumo(item, theme));
    },
    enabled:
      !!ano &&
      (nivel === "grupo" ||
        (nivel === "subgrupo" && !!grupoId) ||
        (nivel === "rubrica" && !!grupoId && !!subgrupoId) ||
        (nivel === "notas" && !!grupoId && !!subgrupoId && !!rubricaId)),
  });
};

const fetchSummaryFinancial = async ({
  nivel,
  modo,
  ano,
  mes,
  grupoId,
  subgrupoId,
  // rubricaId,
}: Params): Promise<ResumoPorGrupo[]> => {
  if (nivel === "grupo") {
    return modo === "mensal"
      ? (await getResumoMensalPorGrupo(ano, mes!)).data
      : (await getResumoAnualPorGrupo(ano)).data;
  }

  if (nivel === "subgrupo") {
    if (!grupoId) return [];
    return modo === "mensal"
      ? (await getResumoMensalPorSubgrupo(ano, mes!, grupoId)).data
      : (await getResumoAnualPorSubGrupo(ano, grupoId)).data;
  }

  if (nivel === "rubrica") {
    if (!grupoId || !subgrupoId) return [];
    return modo === "mensal"
      ? (await getResumoMensalPorRubrica(ano, mes!, grupoId, subgrupoId)).data
      : (await getResumoAnualPorRubrica(ano, grupoId, subgrupoId)).data;
  }
  return [];
};
