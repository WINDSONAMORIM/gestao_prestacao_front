import { useQuery } from "@tanstack/react-query";
import { mapResumo } from "../resumoFinanceiro/financeiro.mapper";
import { useTheme } from "@mui/material";
import { ResumoPorGrupo } from "../resumoFinanceiro/financeiro.types";
import { getTopExcedenteAnual, getTopExcedenteAnualRubrica, getTopExcedenteAnualSubgrupo, getTopExcedenteMensal, getTopExcedenteMensalRubrica, getTopExcedenteMensalSubgrupo } from "./tendencia.service";
import { Excedente } from "@/store/excedenteStore";


type Nivel = "grupo" | "subgrupo" | "rubrica";

interface Params {
  nivel: Nivel;
  modo: "mensal" | "consolidado";
  ano: number;
  mes?: number;
  grupoId?: string | null;
  subgrupoId?: string | null;
}

export const useExcedente = ({
nivel,modo,ano,mes,grupoId,subgrupoId
}:Params)=>{
    const theme = useTheme()
    return useQuery({
      queryKey: ["excedente", nivel, modo, ano, mes, grupoId, subgrupoId],
      queryFn: async () => {
        let result: Excedente[] = [];

        if (nivel === "grupo") {
          console.log("Use query Excedente Grupo");
          result =
            modo === "mensal"
              ? (await getTopExcedenteMensal(ano, mes!)).data
              : (await getTopExcedenteAnual(ano)).data;
        }
        if (nivel === "subgrupo") {
          console.log("Use query Excedente SubGrupo");
          result =
            modo === "mensal"
              ? (await getTopExcedenteMensalSubgrupo(ano, grupoId!, mes!)).data
              : (await getTopExcedenteAnualSubgrupo(ano, grupoId!)).data;
        }
        if (nivel === "rubrica") {
          console.log("Use query Excedente Rubrica");
          result =
            modo === "mensal"
              ? (await getTopExcedenteMensalRubrica(ano, grupoId!, mes!, subgrupoId!)).data
              : (await getTopExcedenteAnualRubrica(ano, grupoId!, subgrupoId!)).data;
        }
        // return result.map(item => mapResumo(item, theme));
        return result.map(item => item);
      },
      enabled:
      !!ano &&
      (nivel === "grupo" ||
        (nivel === "subgrupo" && !!grupoId) ||
        (nivel === "rubrica" && !!grupoId && !!subgrupoId)),
    });
}