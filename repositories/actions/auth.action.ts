"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import {
  AuthService,
  IUser,
  LoginCredentials,
  OtpData,
  RegisterData,
  ResendData,
} from "../services";
import { ApiResponse } from "@/config";

/**
 * Login action
 */
export async function loginAction(
  credentials: LoginCredentials
): Promise<ApiResponse> {
  try {
    const response = await AuthService.login(credentials);

    if (response.success && response.data) {
      return {
        success: true,
        message: response.message || "Login successful",
        data: response.data,
      };
    }

    return {
      success: false,
      message: response.message || "Login failed",
    };
  } catch (error) {
    return {
      success: false,
      message: "An error occurred during login",
    };
  }
}

/**
 * Register action
 */
export async function registerAction(data: RegisterData): Promise<ApiResponse> {
  try {
    const response = await AuthService.register(data);

    if (response.success && response.data?._id) {
      return {
        success: true,
        message: response.message || "Registration successful",
        data: response.data,
      };
    } else {
      return {
        success: false,
        message: response.message || "Registration failed",
      };
    }
  } catch (error) {
    return {
      success: false,
      message: "An error occurred during registration",
    };
  }
}

/**
 * update user action
 */
export async function updateUserAction(data: IUser): Promise<ApiResponse> {
  try {
    const response = await AuthService.updateUser(data);
    if (response.success) {
      return {
        success: true,
        message: response.message || "User updated successful",
        data: response.data,
      };
    } else {
      return {
        success: false,
        message: response.message || "update user failed",
      };
    }
  } catch (error) {
    return {
      success: false,
      message: "An error occurred during registration",
    };
  }
}
/**
 * update password action
 */
export async function changePasswordAction(data: {
  oldPassword: string;
  newPassword: string;
}): Promise<ApiResponse> {
  try {
    const response = await AuthService.changePassword(
      data?.oldPassword,
      data?.newPassword
    );
    if (response.success) {
      return {
        success: true,
        message: response.message || "User password updated successful",
        data: response.data,
      };
    } else {
      return {
        success: false,
        message: response.message || "update user password failed",
      };
    }
  } catch (error) {
    return {
      success: false,
      message: "An error occurred during user password",
    };
  }
}

/**
 * Verify OTP action
 */
export async function verifyOtpAction(data: OtpData): Promise<ApiResponse> {
  try {
    const response = await AuthService.verifyOtp(data);
    if (response.success) {
      return {
        success: true,
        message: response.message || "OTP verified successfully",
        data: response.data,
      };
    } else {
      return {
        success: false,
        message: response.message || "OTP verification failed",
      };
    }
  } catch (error) {
    return {
      success: false,
      message: "An error occurred during OTP verification",
    };
  }
}

/**
 * Logout action
 */
export async function logoutAction(): Promise<void> {
  try {
    await AuthService.logout();
  } catch (error) {
    console.error("Logout error:", error);
  } finally {
    const cookieStore = await cookies();
    cookieStore.delete("auth_token");
    redirect("/login");
  }
}

/**
 * Get current user action
 */
export async function getCurrentUserAction(): Promise<ApiResponse> {
  try {
    return await AuthService.getCurrentUser();
  } catch (error) {
    return {
      success: false,
      message: "Failed to get current user",
    };
  }
}

export async function resendOtpAction({
  email,
}: ResendData): Promise<ApiResponse> {
  try {
    const response = await AuthService.resendOtp(email);

    if (response.success) {
      return {
        success: true,
        message: response.message || "OTP resend successfully",
        data: response.data,
      };
    } else {
      return {
        success: false,
        message: response.message || "OTP verification failed",
      };
    }
  } catch (error) {
    return {
      success: false,
      message: "An error occurred during OTP verification",
    };
  }
}
export async function forgotPasswordAction({
  email,
}: ResendData): Promise<ApiResponse> {
  try {
    const response = await AuthService.forgotPassword(email);

    if (response.success && response.data) {
      return {
        success: true,
        message: response.message || "OTP send successfully",
        data: response.data,
      };
    } else {
      return {
        success: false,
        message: response.message || "OTP verification failed",
      };
    }
  } catch (error) {
    return {
      success: false,
      message: "An error occurred during OTP verification",
    };
  }
}
export async function deleteUserAction(): Promise<ApiResponse> {
  try {
    const response = await AuthService.deleteUser();
    if (response.success) {
      return {
        success: true,
        message: response?.message || "User deleted successfully",
        data: response.data,
      };
    } else {
      return {
        success: false,
        message:
          response?.message ||
          response?.data.message ||
          "OTP verification failed",
      };
    }
  } catch (error) {
    return {
      success: false,
      message: "Something Went wrong",
    };
  }
}
