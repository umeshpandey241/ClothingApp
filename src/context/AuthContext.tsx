import React, { createContext, useContext, useState } from 'react';
import type { AuthUser } from '../types/types';
import { DEMO_USER } from '../data/mockData';

const DEMO_CRED = { email: 'demo@fashion.com', password: 'demo1234' };

interface AuthContextValue {
  user: AuthUser | null;
  isLoading: boolean;
  signIn: (
    email: string,
    password: string,
  ) => Promise<{ success: boolean; error?: string }>;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const signIn = async (email: string, password: string) => {
    setIsLoading(true);
    await new Promise(r => setTimeout(() => r(undefined), 800));
    setIsLoading(false);
    if (
      email.trim().toLowerCase() === DEMO_CRED.email &&
      password === DEMO_CRED.password
    ) {
      setUser(DEMO_USER);
      return { success: true };
    }
    return {
      success: false,
      error: 'Invalid credentials. Use demo@fashion.com / demo1234',
    };
  };

  const signOut = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, isLoading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be inside AuthProvider');
  return ctx;
};
