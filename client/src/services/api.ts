const API_URL = import.meta.env.VITE_API_URL;

export interface ContactData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
}

export const submitContactForm = async (
  contactData: ContactData,
): Promise<ApiResponse<ContactData>> => {
  const response = await fetch(`${API_URL}/contact`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(contactData),
  });

  const result: ApiResponse<ContactData> = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Something went wrong");
  }

  return result;
};
