import { useQuery } from "@tanstack/react-query";
import { getTopExcedenteAnual, getTopExcedenteAnualRubrica, getTopExcedenteAnualSubgrupo, getTopExcedenteMensal, getTopExcedenteMensalRubrica, getTopExcedenteMensalSubgrupo } from "./tendencia.service";
import { Excedente } from "@/store/excedenteStore";
import { Level } from "@/store/drillStore";


// type Nivel = "grupo" | "subgrupo" | "rubrica" | "notas";
export type Nivel = Exclude<Level, "consolidado">;

interface Params {
  nivel: Nivel;
  modo: "mensal" | "anual";
  ano: number;
  mes?: number;
  grupoId?: string | null;
  subgrupoId?: string | null;
}

export const useExcedente = ({
nivel,modo,ano,mes,grupoId,subgrupoId
}:Params)=>{
    return useQuery({
      queryKey: ["excedente", nivel, modo, ano, mes, grupoId, subgrupoId],
      queryFn: async () => {
        let result: Excedente[] = [];

        if (nivel === "grupo") {
          result =
            modo === "mensal"
              ? (await getTopExcedenteMensal(ano, mes!)).data
              : (await getTopExcedenteAnual(ano)).data;
        }
        if (nivel === "subgrupo") {
          result =
            modo === "mensal"
              ? (await getTopExcedenteMensalSubgrupo(ano, mes!, grupoId!)).data
              : (await getTopExcedenteAnualSubgrupo(ano, grupoId!)).data;
        }
        if (nivel === "rubrica") {
          result =
            modo === "mensal"
              ? (await getTopExcedenteMensalRubrica(ano, grupoId!, mes!, subgrupoId!)).data
              : (await getTopExcedenteAnualRubrica(ano, grupoId!, subgrupoId!)).data;
        }
        return result.map(item => item);
      },
      enabled:
      !!ano &&
      (nivel === "grupo" ||
        (nivel === "subgrupo" && !!grupoId) ||
        (nivel === "rubrica" && !!grupoId && !!subgrupoId)),
    });
}