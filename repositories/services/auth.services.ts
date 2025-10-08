/* eslint-disable @typescript-eslint/no-explicit-any */
// repositories/auth.service.ts - Alternative approach
import { ApiResponse, ApiService } from "@/config";

// Types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  phone: string;
  role: string;
  status: string;
}

export interface OtpData {
  otp: string;
  email: string;
}

export interface ResendData {
  email: string;
}

export interface AuthUser {
  _id: string;
  name?: string;
  email: string;
  role: string;
  status?: string;
  phone: string;
  isDeleted?: boolean;
}
export interface IUser {
  name: string;
  email: string;
  role?: string;
  status?: string;
  phone: string;
}
export interface AuthResponse {
  user: AuthUser;
  accessToken: string;
}

export class AuthService {
  private static baseUrl = "/auth";

  /**
   * Adapt backend response to our ApiResponse format
   */
  private static adaptResponse<T>(response: any): ApiResponse<T> {
    // If response already has success field, return as is
    if (response.success !== undefined) {
      return response;
    }

    // If response has data field but no success field
    if (response.data !== undefined) {
      return {
        success: true,
        data: response.data,
        message: response.message || "Success",
      };
    }

    // If response is the data itself (your backend case)
    return {
      success: true,
      data: response as T,
      message: "Success",
    };
  }

  /**
   * Login user
   */
  static async login(
    credentials: LoginCredentials
  ): Promise<ApiResponse<AuthResponse>> {
    const response = await ApiService.post<any>(
      `${this.baseUrl}/login`,
      credentials
    );
    return this.adaptResponse<AuthResponse>(response.data || response);
  }

  /**
   * Register user
   */
  static async register(data: RegisterData): Promise<ApiResponse<AuthUser>> {
    const response = await ApiService.post<any>(
      `${this.baseUrl}/register`,
      data
    );
    return this.adaptResponse<AuthUser>(response.data || response);
  }

  /**
   * Register user
   */
  static async updateUser(data: IUser): Promise<ApiResponse<IUser>> {
    const response = await ApiService.put<any>(`/user`, data);
    return this.adaptResponse<IUser>(response.data || response);
  }

  /**
   * Verify OTP
   */
  static async verifyOtp(data: OtpData): Promise<ApiResponse<AuthResponse>> {
    const response = await ApiService.post<any>(
      `${this.baseUrl}/verify-otp`,
      data
    );
    return this.adaptResponse<AuthResponse>(response.data || response);
  }

  /**
   * Resend OTP
   */
  static async resendOtp(email: string): Promise<ApiResponse> {
    const response = await ApiService.post<any>(`${this.baseUrl}/resend-otp`, {
      email,
    });
    return this.adaptResponse(response.data || response);
  }

  /**
   * Logout user
   */
  static async logout(): Promise<ApiResponse> {
    const response = await ApiService.post<any>(`${this.baseUrl}/logout`);
    return this.adaptResponse(response.data || response);
  }
  /**
   * Delete user
   */
  static async deleteUser(): Promise<ApiResponse> {
    const response = await ApiService.delete<any>(`/user`);
    return this.adaptResponse(response.data || response);
  }

  /**
   * Get current user
   */
  static async getCurrentUser(): Promise<ApiResponse<AuthUser>> {
    const response = await ApiService.get<any>(`${this.baseUrl}/me`);
    return this.adaptResponse<AuthUser>(response.data || response);
  }

  /**
   * Refresh token
   */
  static async refreshToken(): Promise<ApiResponse<{ token: string }>> {
    const response = await ApiService.post<any>(`${this.baseUrl}/refresh`);
    return this.adaptResponse<{ token: string }>(response.data || response);
  }

  /**
   * Forgot password
   */
  static async forgotPassword(email: string): Promise<ApiResponse> {
    const response = await ApiService.post<any>(
      `${this.baseUrl}/forgot-password`,
      { email }
    );
    return this.adaptResponse(response.data || response);
  }

  /**
   * Reset password
   */
  static async resetPassword(
    token: string,
    password: string,
    passwordConfirmation: string
  ): Promise<ApiResponse> {
    const response = await ApiService.post<any>(
      `${this.baseUrl}/reset-password`,
      {
        token,
        password,
        password_confirmation: passwordConfirmation,
      }
    );
    return this.adaptResponse(response.data || response);
  }
  /**
   * Change password
   */
  static async changePassword(
    oldPassword: string,
    newPassword: string
  ): Promise<ApiResponse> {
    const response = await ApiService.put<any>(`/user/change-password`, {
      oldPassword,
      newPassword,
    });
    return this.adaptResponse(response.data || response);
  }
}
