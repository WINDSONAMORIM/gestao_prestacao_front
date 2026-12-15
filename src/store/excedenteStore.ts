import { create } from "zustand";

export interface Excedente {
    id_grupo: string;
    id_subgrupo?:string;
    id_rubrica?:string;
    descricao: string,
    orcado: number;
    realizado: number;
    diferenca: number;
    perc: number;
}

interface ExcedenteState{
    excedentes: Excedente[];
    setExcedentes:(data:Excedente[])=>void;
}

export const useExcedenteStore = create<ExcedenteState>((set) => ({
    excedentes: [],
    setExcedentes: (data)=> set({
        excedentes: data
    })
}))