"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { authService } from "@/services/auth.service";
import { User as ApiUser, LoginRequest, ApiError } from "@/types/api";

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
}

interface LoginCredentials {
  username: string;
  password: string;
}

interface AuthState {
  user: User | null;
  isLoading: boolean;
  error: string | null;
}

export function useAuth() {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isLoading: true,
    error: null,
  });
  const router = useRouter();

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const user = await authService.validateTokenAndGetUser();
      if (user) {
        // Map API user to local user format
        const mappedUser: User = {
          id: user.id,
          name: user.fullname,
          email: `${user.userName}@shrine.gov.iq`, // Construct email if not provided
          role: user.role,
          department: "إدارة التسكين", // Default department, should come from API
        };
        
        setAuthState({
          user: mappedUser,
          isLoading: false,
          error: null,
        });
      } else {
        setAuthState({
          user: null,
          isLoading: false,
          error: null,
        });
      }
    } catch (error) {
      const apiError = error as ApiError;
      setAuthState({
        user: null,
        isLoading: false,
        error: apiError.message || "حدث خطأ في التحقق من صحة تسجيل الدخول",
      });
    }
  };

  const login = async (credentials: LoginCredentials): Promise<boolean> => {
    setAuthState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const loginRequest: LoginRequest = {
        userName: credentials.username,
        password: credentials.password,
      };

      const response = await authService.login(loginRequest);
      
      if (response.access_token && response.user) {
        // Map API user to local user format
        const mappedUser: User = {
          id: response.user.id,
          name: response.user.fullname,
          email: `${response.user.userName}@shrine.gov.iq`, // Construct email if not provided
          role: response.user.role,
          department: "إدارة التسكين", // Default department
        };
        
        setAuthState({
          user: mappedUser,
          isLoading: false,
          error: null,
        });

        router.push("/dashboard");
        return true;
      } else {
        setAuthState(prev => ({
          ...prev,
          isLoading: false,
          error: "فشل في تسجيل الدخول. يرجى المحاولة مرة أخرى.",
        }));
        return false;
      }
    } catch (error) {
      const apiError = error as ApiError;
      let errorMessage = "حدث خطأ أثناء تسجيل الدخول. يرجى المحاولة مرة أخرى.";
      
      if (apiError.statusCode === 401) {
        errorMessage = "اسم المستخدم أو كلمة المرور غير صحيحة";
      } else if (apiError.statusCode === 0) {
        errorMessage = "لا يمكن الاتصال بالخادم. يرجى التحقق من اتصال الإنترنت.";
      }
      
      setAuthState(prev => ({
        ...prev,
        isLoading: false,
        error: errorMessage,
      }));
      return false;
    }
  };

  const logout = () => {
    authService.logout(); // This will clear the token and redirect
    setAuthState({
      user: null,
      isLoading: false,
      error: null,
    });
  };

  const clearError = () => {
    setAuthState(prev => ({ ...prev, error: null }));
  };

  return {
    user: authState.user,
    isLoading: authState.isLoading,
    error: authState.error,
    login,
    logout,
    clearError,
    isAuthenticated: !!authState.user,
  };
}

// Additional auth hooks that can be added in the future
export function useAuthActions() {
  return {
    changePassword: authService.changePassword.bind(authService),
    resetPassword: authService.resetPassword.bind(authService),
    getAllUsers: authService.getAllUsers.bind(authService),
    register: authService.register.bind(authService),
  };
}