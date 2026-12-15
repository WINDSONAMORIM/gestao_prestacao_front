"use client";
import { useQuery } from "@tanstack/react-query";
import { RealizadoTotal } from "./realizado.types";
import { getTotalRealizadoAnual, getTotalRealizadoMensal } from "./realizado.service";

export const UseRealizadoTotalAnual = (ano: number) => {
  const { data, isLoading } = useQuery<RealizadoTotal>({
    queryKey: ["realizadoTotal", ano],
    queryFn: () => getTotalRealizadoAnual(ano).then(res => res.data),
    enabled: !!ano
  });

  return {
    value: data?.total ?? null,
    loading: isLoading,
  };
};

export const UseRealizadoTotalMensal = (ano: number, mes: number) => {
  const { data, isLoading } = useQuery<RealizadoTotal>({
    queryKey: ["realizadoTotal", ano, mes],
    queryFn: () => getTotalRealizadoMensal(ano, mes).then(res => res.data),
    enabled: !!ano && !!mes,
  });

  return {
    value: data?.total ?? null,
    loading: isLoading,
  };
};

export const useRealizadoModo = (modo: string, ano: number, mes: number) => {
  const isMensal = modo === "mensal";

  const realizadoMensal = UseRealizadoTotalMensal(ano, mes);
  const realizadoAnual = UseRealizadoTotalAnual(ano);

  return {
    value: isMensal ? realizadoMensal.value : realizadoAnual.value,
    loading: isMensal ? realizadoMensal.loading : realizadoAnual.loading,
  };
};
