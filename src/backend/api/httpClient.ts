import axios, { AxiosError } from "axios";
import { API_BASE_URL } from "./endpoints";

export class ApiError extends Error {
  readonly status?: number;
  readonly isNetworkError: boolean;

  constructor(message: string, options?: { status?: number; isNetworkError?: boolean }) {
    super(message);
    this.name = "ApiError";
    this.status = options?.status;
    this.isNetworkError = Boolean(options?.isNetworkError);
  }
}

export const httpClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 12000,
  headers: {
    Accept: "application/json",
  },
});

httpClient.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (axios.isAxiosError(error)) {
      const axiosError = error as AxiosError<{ message?: string }>;
      const status = axiosError.response?.status;
      const isNetworkError = !axiosError.response;
      const serverMessage = axiosError.response?.data?.message;

      if (axiosError.code === "ECONNABORTED") {
        return Promise.reject(
          new ApiError("Request timed out. Please check your connection and try again.", {
            status,
            isNetworkError: true,
          })
        );
      }

      if (isNetworkError) {
        return Promise.reject(
          new ApiError("Unable to reach the store server. Check your internet connection.", {
            isNetworkError: true,
          })
        );
      }

      return Promise.reject(
        new ApiError(serverMessage ?? `Server returned an error (${status}).`, {
          status,
          isNetworkError: false,
        })
      );
    }

    if (error instanceof Error) {
      return Promise.reject(new ApiError(error.message));
    }

    return Promise.reject(new ApiError("An unexpected error occurred."));
  }
);
