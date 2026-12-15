export interface loginSicap {
  Login: string;
  Senha: string;
  ParceriaId: number;
}

export interface ConnectionSicap {  
    connected: boolean;
}

export interface DocumentosSicap{
  Id: number;
  NFDoc: string;
  Fornecedor: string;
  Valor: number;
}


export interface ParamsDocumentosFinanceirosRubrica{
    ano: number;
    mes:number| null;
    rubricaId: string;
}