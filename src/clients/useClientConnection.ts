import { getTokenMyflux } from "./myFlux/integrations.myflux.service";
import { connectSicap } from "./sicap/sicap.service";
import { Client } from "./clients";
import { useQueryClient } from "@tanstack/react-query";
import { ApiResponse } from "@/types/apiResponse";

export interface ConnectParams {
  username: string;
  password: string;
  client: Client;
}

export interface ConnectData {
  connected: boolean;
}

export type ConnectResponse = ApiResponse<ConnectData>;

export const useClientConnection = () => {
  const queryClient = useQueryClient();

  const connect = async ({
    username,
    password,
    client,
  }: ConnectParams): Promise<ConnectResponse> => {
    const response = await (async () => {
      switch (client.id) {
        case "myflux": {
          const myfluxResponse = await getTokenMyflux({ username, password });
          console.log(myfluxResponse)
          return {
            ...myfluxResponse,
            data: {
              connected: !!myfluxResponse.data.connected,
            },
          };
        }

        // case "sicap": {
        //   const sicapResponse = await connectSicap({
        //     Login: username,
        //     Senha: password,
        //     ParceriaId: 0,
        //   });
        //   const {connected} = sicapResponse.data;
        //   return {...sicapResponse, data: {...sicapResponse.data, connected}};
        //   break;
        // }

        default:
          return {
            statusCode: 400,
            success: false,
            message: `Cliente não suportado: ${client.id}`,
            data: {
              connected: false,
            },
          };
      }
    })();
      
    if (response.success && response.data.connected){
      await queryClient.invalidateQueries({
        queryKey: ["client-status", client.id],
      });
     
      if (client.id === "sicap") {
        await queryClient.invalidateQueries({
          queryKey: ["financeiro"],
        });
      }
    }
    return response;
  };

  return { connect };
};
