import { useEffect, useState } from "react";
import { checkBackendConnection } from "../services/api";

interface BackendState {
  loading: boolean;
  connected: boolean;
  error: string | null;
}

export const useBackend = () => {
  const [state, setState] = useState<BackendState>({
    loading: true,
    connected: false,
    error: null,
  });

  useEffect(() => {
    const checkConnection = async () => {
      try {
        await checkBackendConnection();

        setState({
          loading: false,
          connected: true,
          error: null,
        });
      } catch (error) {
        setState({
          loading: false,
          connected: false,
          error: error instanceof Error ? error.message : "Connection failed",
        });
      }
    };

    checkConnection();
  }, []);

  return state;
};
