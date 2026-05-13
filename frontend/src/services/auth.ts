import api from './api';

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  preferences: {
    emailNotifications: boolean;
    reminderFrequency: string;
  };
  lastLogin?: Date;
  createdAt: Date;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  token: string;
  user: User;
  message: string;
}

// Auth API functions
export const authService = {
  // Register new user
  register: async (data: RegisterData): Promise<AuthResponse> => {
    console.log('=== REGISTRATION DEBUG ===');
    console.log('Sending registration data:', data);
    console.log('API URL:', 'http://localhost:5000/api/auth/register');
    
    try {
      const response = await api.post('/auth/register', data);
      console.log('Registration successful:', response.data);
      return response.data;
    } catch (error: any) {
      console.error('Registration failed:', error);
      console.error('Error response:', error.response?.data);
      console.error('Error status:', error.response?.status);
      console.error('Error headers:', error.response?.headers);
      throw error;
    }
  },

  // Login user
  login: async (data: LoginData): Promise<AuthResponse> => {
    const response = await api.post('/auth/login', data);
    return response.data;
  },

  // Get current user
  getMe: async (): Promise<{ success: boolean; user: User }> => {
    const response = await api.get('/auth/me');
    return response.data;
  },

  // Update user profile
  updateProfile: async (data: Partial<User>): Promise<{ success: boolean; user: User; message: string }> => {
    const response = await api.put('/auth/profile', data);
    return response.data;
  },

  // Change password
  changePassword: async (data: { currentPassword: string; newPassword: string }): Promise<{ success: boolean; message: string }> => {
    const response = await api.put('/auth/password', data);
    return response.data;
  },
};