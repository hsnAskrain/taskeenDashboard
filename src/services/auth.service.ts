import { apiClient } from '@/lib/api-client';
import { 
  LoginRequest, 
  LoginResponse, 
  RegisterRequest, 
  ChangePasswordRequest, 
  ResetPasswordRequest, 
  User 
} from '@/types/api';

class AuthService {
  // Login user
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    const response = await apiClient.post<LoginResponse>('/auth/login', credentials);
    
    // Store the token in a cookie
    if (response.access_token) {
      this.setAuthToken(response.access_token);
    }
    
    return response;
  }

  // Register new user (Admin only)
  async register(userData: RegisterRequest): Promise<User> {
    const response = await apiClient.post<User>('/auth/register', userData);
    return response;
  }

  // Get user profile
  async getProfile(): Promise<User> {
    const response = await apiClient.get<User>('/auth/profile');
    return response;
  }

  // Get all users (Admin only)
  async getAllUsers(): Promise<User[]> {
    const response = await apiClient.get<User[]>('/auth/users');
    return response;
  }

  // Change password
  async changePassword(passwordData: ChangePasswordRequest): Promise<void> {
    await apiClient.post<void>('/auth/change-password', passwordData);
  }

  // Reset user password (Admin only)
  async resetPassword(resetData: ResetPasswordRequest): Promise<void> {
    await apiClient.post<void>('/auth/reset-password', resetData);
  }

  // Logout user
  logout(): void {
    this.clearAuthToken();
    // Redirect to login page
    if (typeof window !== 'undefined') {
      window.location.href = '/login';
    }
  }

  // Token management methods
  private setAuthToken(token: string): void {
    if (typeof window !== 'undefined') {
      // Set cookie with 7 days expiration
      const expires = new Date();
      expires.setTime(expires.getTime() + 7 * 24 * 60 * 60 * 1000);
      document.cookie = `authToken=${token};expires=${expires.toUTCString()};path=/;SameSite=Strict;Secure=${window.location.protocol === 'https:'}`;
    }
  }

  getAuthToken(): string | null {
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

  private clearAuthToken(): void {
    if (typeof window !== 'undefined') {
      document.cookie = 'authToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; SameSite=Strict';
    }
  }

  // Check if user is authenticated
  isAuthenticated(): boolean {
    const token = this.getAuthToken();
    return token !== null && token.length > 0;
  }

  // Validate token and get user data
  async validateTokenAndGetUser(): Promise<User | null> {
    try {
      if (!this.isAuthenticated()) {
        return null;
      }
      
      const user = await this.getProfile();
      return user;
    } catch (error) {
      // Token is invalid, clear it
      this.clearAuthToken();
      return null;
    }
  }
}

// Create and export singleton instance
export const authService = new AuthService();
export default authService;