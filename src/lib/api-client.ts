import { ApiError, ApiResponse } from '@/types/api';

// API configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3001';

class ApiClient {
  private baseURL: string;

  constructor(baseURL: string = API_BASE_URL) {
    this.baseURL = baseURL;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;
    
    // Get token from cookie for authentication
    const token = this.getAuthToken();
    
    const defaultHeaders: HeadersInit = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };

    // Add authorization header if token exists
    if (token) {
      defaultHeaders.Authorization = `Bearer ${token}`;
    }

    const config: RequestInit = {
      ...options,
      headers: {
        ...defaultHeaders,
        ...options.headers,
      },
    };

    try {
      const response = await fetch(url, config);

      // Handle authentication errors
      if (response.status === 401) {
        this.handleAuthenticationError();
        throw new Error('Authentication required');
      }

      // Handle other HTTP errors
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        const error: ApiError = {
          message: errorData.message || `HTTP ${response.status}: ${response.statusText}`,
          statusCode: response.status,
          error: errorData.error || response.statusText,
        };
        throw error;
      }

      // Handle empty responses
      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        return {} as T;
      }

      const data = await response.json();
      return data;
    } catch (error) {
      // Network errors or parsing errors
      if (error instanceof TypeError && error.message.includes('fetch')) {
        const networkError: ApiError = {
          message: 'لا يمكن الاتصال بالخادم. يرجى التأكد من تشغيل الخادم والاتصال بالإنترنت.',
          statusCode: 0,
          error: 'NETWORK_ERROR',
        };
        throw networkError;
      }
      
      // Re-throw API errors as-is
      if (this.isApiError(error)) {
        throw error;
      }
      
      // Handle connection errors
      if (error instanceof Error && error.message.includes('Failed to fetch')) {
        const connectionError: ApiError = {
          message: 'فشل في الاتصال بالخادم. يرجى التحقق من إعدادات الشبكة.',
          statusCode: 0,
          error: 'CONNECTION_ERROR',
        };
        throw connectionError;
      }
      
      // Generic error handling
      const genericError: ApiError = {
        message: error instanceof Error ? error.message : 'حدث خطأ غير متوقع',
        statusCode: 500,
        error: 'UNKNOWN_ERROR',
      };
      console.error('API Client Error:', error);
      throw genericError;
    }
  }

  private isApiError(error: unknown): error is ApiError {
    return (
      typeof error === 'object' &&
      error !== null &&
      'message' in error &&
      'statusCode' in error
    );
  }

  private getAuthToken(): string | null {
    if (typeof window === 'undefined') {
      return null; // Server-side rendering
    }

    const cookies = document.cookie.split(';');
    const authCookie = cookies.find(cookie => 
      cookie.trim().startsWith('authToken=')
    );
    
    if (authCookie) {
      return authCookie.split('=')[1];
    }
    
    return null;
  }

  private handleAuthenticationError(): void {
    // Clear authentication token
    if (typeof window !== 'undefined') {
      document.cookie = 'authToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
      
      // Redirect to login page if not already there
      const currentPath = window.location.pathname;
      if (currentPath !== '/login') {
        window.location.href = '/login';
      }
    }
  }

  // HTTP method wrappers
  async get<T>(endpoint: string, params?: Record<string, string>): Promise<T> {
    let url = endpoint;
    if (params) {
      const searchParams = new URLSearchParams(params);
      url += `?${searchParams.toString()}`;
    }
    return this.request<T>(url, { method: 'GET' });
  }

  async post<T>(endpoint: string, data?: unknown): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  async put<T>(endpoint: string, data?: unknown): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  async patch<T>(endpoint: string, data?: unknown): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'PATCH',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  async delete<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: 'DELETE' });
  }

  // File upload method
  async uploadFile<T>(endpoint: string, file: File, additionalData?: Record<string, string>): Promise<T> {
    const token = this.getAuthToken();
    const formData = new FormData();
    formData.append('file', file);
    
    if (additionalData) {
      Object.entries(additionalData).forEach(([key, value]) => {
        formData.append(key, value);
      });
    }

    const headers: HeadersInit = {};
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    return this.request<T>(endpoint, {
      method: 'POST',
      body: formData,
      headers,
    });
  }
}

// Create and export a singleton instance
export const apiClient = new ApiClient();

// Utility functions for common operations
export const createApiWrapper = <T>(apiCall: () => Promise<T>) => {
  return async (): Promise<{ data: T | null; error: ApiError | null; loading: boolean }> => {
    try {
      const data = await apiCall();
      return { data, error: null, loading: false };
    } catch (error) {
      const apiError = error as ApiError;
      return { data: null, error: apiError, loading: false };
    }
  };
};

// Retry mechanism for failed requests
export const withRetry = <T>(
  apiCall: () => Promise<T>,
  maxRetries: number = 3,
  delay: number = 1000
): Promise<T> => {
  return new Promise(async (resolve, reject) => {
    let attempts = 0;
    
    const attemptRequest = async () => {
      try {
        const result = await apiCall();
        resolve(result);
      } catch (error) {
        attempts++;
        
        const apiError = error as ApiError;
        
        // Don't retry authentication or client errors
        if (apiError.statusCode < 500 && apiError.statusCode !== 0) {
          reject(error);
          return;
        }
        
        if (attempts >= maxRetries) {
          reject(error);
          return;
        }
        
        // Wait before retrying
        setTimeout(attemptRequest, delay * attempts);
      }
    };
    
    attemptRequest();
  });
};

export default apiClient;