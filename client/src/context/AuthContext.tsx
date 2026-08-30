import React, { createContext, useContext, useEffect, useState } from 'react';
import { authApi } from '../services/api';
import { UserProfile } from '../types';

interface AuthContextType {
  user: UserProfile | null;
  isLoading: boolean;
  loginWithGoogle: () => Promise<void>;
  loginWithEmailPassword: (payload: { email: string; password: string }) => Promise<UserProfile>;
  registerWithEmailPassword: (payload: { name: string; email: string; password: string }) => Promise<UserProfile>;
  logout: () => Promise<void>;
  activateDemo: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const currentUser = await authApi.getMe();
        setUser(currentUser);
      } catch (err) {
        console.warn('Could not fetch user session:', err);
      } finally {
        setIsLoading(false);
      }
    };
    checkAuth();
  }, []);

  const loginWithGoogle = async () => {
    try {
      const url = await authApi.getAuthUrl();
      if (url.includes('mode=demo_fallback')) {
        await activateDemo();
      } else {
        window.location.href = url;
      }
    } catch (err) {
      console.error('Login redirection failed:', err);
    }
  };

  const loginWithEmailPassword = async (payload: { email: string; password: string }) => {
    const user = await authApi.login(payload);
    setUser(user);
    return user;
  };

  const registerWithEmailPassword = async (payload: { name: string; email: string; password: string }) => {
    const user = await authApi.register(payload);
    setUser(user);
    return user;
  };

  const logout = async () => {
    try {
      await authApi.logout();
      setUser(null);
    } catch (err) {
      console.error('Logout failed:', err);
    }
  };

  const activateDemo = async () => {
    try {
      setIsLoading(true);
      const demoUser = await authApi.enableDemoMode();
      setUser(demoUser);
    } catch (err) {
      console.error('Failed to enable demo mode:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        loginWithGoogle,
        loginWithEmailPassword,
        registerWithEmailPassword,
        logout,
        activateDemo
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
