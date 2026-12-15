import { ClientId } from "@/clients/clients";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface ClientConnection {
  connected: boolean;
}

interface Clients {
  myflux: ClientConnection;
  sicap: ClientConnection;
}

interface IntegrationState {
  clients: Clients;
  setClientConnection: (
    clientName: ClientId,
    connection: ClientConnection,
  ) => void;
  clearClientConnection: (clientName: keyof Clients) => void;
}

const initialClients: Clients = {
  myflux: {
    connected: false,
  },
  sicap: {
    connected: false,
  },
};

export const useClientsStore = create<IntegrationState>()(
  persist(
    (set) => ({
      clients: initialClients,

      setClientConnection: (clientName, connection) => {
        set((state) => ({
          clients: {
            ...state.clients,
            [clientName]: connection,
          },
        }));
      },
      clearClientConnection: (clientName) => {
        set((state) => ({
          clients: {
            ...state.clients,
            [clientName]: {
              connected: false,
            },
          },
        }));
      },
    }),
    { name: "clients-connections" },
  ),
);
