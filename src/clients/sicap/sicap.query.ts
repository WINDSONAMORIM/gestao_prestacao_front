import { useQuery } from "@tanstack/react-query";
import { documentosFinanceirosRubrica } from "./sicap.service";

export const useSicap = (
  modo: "anual"|"mensal",
  ano: number,
  mes: number|null,
  rubricaId: string | null,
) => {
  return useQuery({
    queryKey: ["sicap", modo, ano, mes, rubricaId],
    queryFn: async () =>
      await documentosFinanceirosRubrica({ ano, mes, rubricaId: rubricaId! }),
    enabled: !!ano && !!rubricaId && (modo==="anual"||mes != null),
  });
};
