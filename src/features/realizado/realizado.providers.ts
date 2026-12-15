// import { getRealizadoTotalMock } from "./realizado.mock";
// import { getTotalRealizadoMensal, getTotalRealizadoAnual } from "./realizado.service";
// import { RealizadoTotal } from "./realizado.types";

// const USE_MOCK = false;

// export const fetchRealizadoTotal = async (ano: number): Promise<RealizadoTotal> => {
//   const response = await getTotalRealizadoAnual(ano);
//   return response.data;
// };

// export const featchRealizadoMensal = async(ano:number, mes:number) : Promise<RealizadoTotal> => {
//   if (USE_MOCK) {
//     await new Promise((r) => setTimeout(r, 500));

//     return getRealizadoTotalMock().data;
//   }
//   const response = await getTotalRealizadoMensal(ano, mes);
//   return response.data;
// }
