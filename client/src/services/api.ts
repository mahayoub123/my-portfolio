const API_URL = import.meta.env.VITE_API_URL;

interface HealthResponse {
  success: boolean;
  message: string;
}

export const checkBackendConnection = async (): Promise<HealthResponse> => {
  const response = await fetch(`${API_URL}/health`);

  const result: HealthResponse = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Backend connection failed");
  }

  return result;
};
