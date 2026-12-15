import { useQuery } from "@tanstack/react-query";

import { ClientId } from "./clients";
import { connection } from "@/service/connection";

interface ClientStatusResponse {
  data: {
    connected: boolean;
  };
}

const statusRoutes: Record<ClientId, string> = {
  myflux: "/myFlux-status",
  sicap: "/sicap-status",
};

export const useClientStatus = (clientId: ClientId) => {
  return useQuery({
    queryKey: ["client-status", clientId],
    queryFn: async () => {
      const response = await connection.get<ClientStatusResponse>(
        statusRoutes[clientId],
      );

      return response.data.data.connected;
    },
    staleTime: 30_000,
    refetchOnWindowFocus: true,
  });
};
