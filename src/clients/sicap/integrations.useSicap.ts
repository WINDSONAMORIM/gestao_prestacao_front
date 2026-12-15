import { useClientsStore } from "@/store/loginStore";
import { useCallback, useState } from "react";
import { getStatusSicap } from "./sicap.service";

export const useValidateSicapConnection = () => {
  const [connected, setConnected] = useState(false);

  const setClientConnection = useClientsStore(
    (state) => state.setClientConnection,
  );

  const validate = useCallback(async () => {
    try {
      const { connected } = await getStatusSicap();

      setConnected(connected);

      setClientConnection("sicap", {
        connected,
      });

      return connected;
    } catch (error) {
      setConnected(false);

      setClientConnection("sicap", {
        connected: false,
      });

      return false;
    }
  }, [setClientConnection]);

  return {
    connected,
    validate,
  };
};
