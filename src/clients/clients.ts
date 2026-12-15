export type ClientId = "myflux" | "sicap"
export interface Client{
  id: ClientId;
  name: string;
  description: string;
  image: string;
  // token?: string;
  // connected: boolean;
}

export const clients : Client[] = [
  {
    id: "myflux",
    name: "Myflux",
    description: "Integração com o Myflux para download de pagamentos em lote.",
    image: "/assets/icons/logo_myflux.png",
    // connected:false
  },
  {
    id: "sicap",
    name: "Sicap",
    description:
      "Integração com o Sistema Sicap para realizar processos via API.",
    image: "/assets/icons/logo_sicap_2.png",
    // connected:false
  },
];
