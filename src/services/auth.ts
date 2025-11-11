/**
 * File: Auth Service
 * Description: Authentication API calls
 * Path: ./client/src/services/auth.ts
 */

import api from './api';
import { User, AuthTokens } from '@/types';

interface LoginCredentials {
  email: string;
  password: string;
}

interface RegisterData {
  email: string;
  password: string;
  name?: string;
}

interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
    tokens: AuthTokens;
  };
}

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthResponse['data']> {
    const response = await api.post<AuthResponse>('/auth/login', credentials);
    return response.data.data;
  },

  async register(data: RegisterData): Promise<AuthResponse['data']> {
    const response = await api.post<AuthResponse>('/auth/register', data);
    return response.data.data;
  },

  async getProfile(): Promise<User> {
    const response = await api.get<{ data: User }>('/auth/profile');
    return response.data.data;
  },

  async refreshToken(refreshToken: string): Promise<AuthTokens> {
    const response = await api.post<{ data: { tokens: AuthTokens } }>('/auth/refresh', {
      refreshToken,
    });
    return response.data.data.tokens;
  },
};
