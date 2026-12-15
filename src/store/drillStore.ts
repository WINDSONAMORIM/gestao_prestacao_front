import { create } from "zustand";

export type Level = "consolidado" | "grupo" | "subgrupo" | "rubrica" | "notas";

interface DrillState {
  level: Level;
  grupoId: string | null;
  subgrupoId: string | null;
  rubricaId: string | null;
  notaId: string | null;

  grupoDescricao?: string;
  subgrupoDescricao?: string;
  rubricaDescricao?: string;

  drillDownGrupo: (id: string, descricao: string) => void;
  drillDownSubgrupo: (id: string, descricao: string) => void;
  drillDownRubrica: (id: string, descricao: string) => void;
  abrirNota: (id: string) => void;
  fecharNota: () => void;

  voltar: () => void;
  reset: () => void;
}

export const useDrillStore = create<DrillState>((set) => ({
  level: "grupo",
  grupoId: null,
  subgrupoId: null,
  rubricaId: null,
  notaId: null,
  grupoDescricao: undefined,
  subgrupoDescricao: undefined,
  rubricaDescricao: undefined,

  drillDownGrupo: (id, descricao) =>
    set({
      grupoId: id,
      grupoDescricao: descricao,
      level: "subgrupo",
      subgrupoId: null,
      subgrupoDescricao: undefined,
      rubricaId: null,
      rubricaDescricao: undefined,
    }),

  drillDownSubgrupo: (id, descricao) =>
    set({
      subgrupoId: id,
      subgrupoDescricao: descricao,
      level: "rubrica",
      rubricaId: null,
      rubricaDescricao: undefined,
    }),

  drillDownRubrica: (id, descricao) =>
    set({
      rubricaId: id,
      rubricaDescricao: descricao,
      level: "notas",
      notaId: null,
    }),

  abrirNota: (id) => set({ notaId: id }),
  fecharNota: () => set({ notaId: null }),

  voltar: () =>
    set((state) => {
      switch (state.level) {
        case "notas":
          return {
            level: "rubrica",
            notaId: null,
            rubricaId: null,
            rubricaDescricao: undefined,
          };
        case "rubrica":
          return {
            level: "subgrupo",
            subgrupoId: null,
            subgrupoDescricao: undefined,
          };
        case "subgrupo":
          return {
            level: "grupo",
            grupoId: null,
            grupoDescricao: undefined,
            subgrupoId: null,
            subgrupoDescricao: undefined,
            rubricaId: null,
            rubricaDescricao: undefined,
          };
        default:
          return state;
      }
    }),

  reset: () =>
    set({
      level: "grupo",
      grupoId: null,
      subgrupoId: null,
      rubricaId: null,
      notaId: null,
      grupoDescricao: undefined,
      subgrupoDescricao: undefined,
      rubricaDescricao: undefined,
    }),
}));
