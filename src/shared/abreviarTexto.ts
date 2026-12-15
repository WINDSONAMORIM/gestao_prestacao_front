const abreviacoes: Record<string, string> = {
  ADICIONAL: "ADIC.",  
  ALIMENTICIA: "ALI.",
  APLICATIVOS: "APP.",
  ASSISTENCIAIS: "ASS.",
  ASSISTENCIAL: "ASS.",
  CONSUMO:" CONS.",
  CONTRIBUICOES: "CONT.",
  DESCONTOS: "DESC.",
  DESPESAS: "DESP.",
  DIVERSAS: "DIV.",
  EDUCACAO: "EDU.",
  ENERGIA: "ENER.",
  INVESTIMENTO: "INV.",
  INVESTIMENTOS: "INV.",
  MATERIAL: "MAT.",
  OUTROS: "OUT.",
  PESSOAL: "PESS.",
  PROGRAMAS: "PROG.",
  REFLEXO: "REFL.",
  SERVICOS: "SERV.",
  SERVIÇOS: "SERV.",
  TERCEIROS: "TER.",
  TERCEIRIZADOS: "TER.",
  TRANSPORTE: "TRANS.",
};

export const abreviaTexto = (text: string) => {
    return text
      .toUpperCase()
      .replace(/[.,-]/g, "")
      .split(" ")
      .filter((p) => p !== "DE")
      .filter((p) => p !== "E")
      .filter((p) => p !== "-")
      .map((p) => abreviacoes[p] ?? p)
      .join(" ");
}