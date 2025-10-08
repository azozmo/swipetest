/* eslint-disable @typescript-eslint/no-explicit-any */

import { AxiosError } from "axios";
import axiosClient, { ApiResponse } from "./axiosClient";

export class ApiService {
  /**
   * GET request
   */
  static async get<T>(
    url: string,
    params?: Record<string, any>
  ): Promise<ApiResponse<T>> {
    try {
      const response = await axiosClient.get<ApiResponse<T>>(url, { params });

      return response.data;
    } catch (error) {
      return this.handleError(error);
    }
  }

  /**
   * POST request
   */
  static async post<T>(
    url: string,
    data?: any,
    config?: any
  ): Promise<ApiResponse<T>> {
    try {
      const response = await axiosClient.post<ApiResponse<T>>(
        url,
        data,
        config
      );
      return response.data;
    } catch (error) {
      return this.handleError(error);
    }
  }

  /**
   * PUT request
   */

  static async put<T>(url: string, data?: any): Promise<ApiResponse<T>> {
    try {
      const response = await axiosClient.put<ApiResponse<T>>(url, data);
      return response.data;
    } catch (error) {
      return this.handleError(error);
    }
  }

  /**
   * PATCH request
   */
  static async patch<T>(url: string, data?: any): Promise<ApiResponse<T>> {
    try {
      const response = await axiosClient.patch<ApiResponse<T>>(url, data);
      return response.data;
    } catch (error) {
      return this.handleError(error);
    }
  }

  /**
   * DELETE request
   */
  static async delete<T>(url: string): Promise<ApiResponse<T>> {
    try {
      const response = await axiosClient.delete<ApiResponse<T>>(url);
      return response.data;
    } catch (error) {
      return this.handleError(error);
    }
  }

  /**
   * Upload file
   */
  static async upload<T>(
    url: string,
    formData: FormData,
    onUploadProgress?: (progressEvent: any) => void
  ): Promise<ApiResponse<T>> {
    try {
      const response = await axiosClient.post<ApiResponse<T>>(url, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        onUploadProgress,
      });
      return response.data;
    } catch (error) {
      return this.handleError(error);
    }
  }

  /**
   * Handle errors
   */
  private static handleError(error: any): ApiResponse {
    if (error instanceof AxiosError) {
      const axiosError = error as AxiosError<ApiResponse>;

      if (axiosError.response?.data) {
        return {
          success: false,
          message: axiosError.response.data.message || "An error occurred",
          errors: axiosError.response.data.errors,
        };
      }

      return {
        success: false,
        message: axiosError.message || "Network error",
      };
    }

    return {
      success: false,
      message: "An unexpected error occurred",
    };
  }
}
