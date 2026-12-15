import { useQuery } from "@tanstack/react-query";
import {
  getBudgetEvolution,
  getBudgetEvolutionByGrupo,
  getBudgetEvolutionBySubGrupo,
} from "./budgetEvoltion.service";
import { DrillLevel } from "@/types/drillLevel";

interface Params {
  level: DrillLevel;
  ano: number;
  grupoId?: string | null;
  subgrupoId?: string | null;
  rubricaId?: string | null;
}

export const useBudgetEvolution = ({
  level,
  ano,
  grupoId,
  subgrupoId,
  rubricaId,
}: Params) => {
  
  return useQuery({
    queryKey: ["budgetEvolution", ano, level, grupoId, subgrupoId, rubricaId],
    queryFn: async () => {
      console.log("useBugetEvolution params: ", {
        level,
        ano,
        grupoId,
        subgrupoId,
        rubricaId,
      })
      switch (level) {
          case "grupo":
              return await getBudgetEvolution(ano);
          case "subgrupo":
              return await getBudgetEvolutionByGrupo(ano, grupoId!);
          case "rubrica":    
              return await getBudgetEvolutionBySubGrupo(ano, grupoId!, subgrupoId!);
        default:
          throw new Error(`Budget evolution não disponível para ${level}`);
      }
    },
    enabled:
      !!ano &&
        (
          level === "grupo" ||
        (level === "subgrupo" && !!grupoId ) ||
        (level === "rubrica" && !!grupoId && !!subgrupoId))
      });
    };
    
    // : !!subgrupoId)),