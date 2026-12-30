import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { apiRequest } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUserState] = useState(null);
  const [status, setStatus] = useState('checking'); // 'checking' | 'authed' | 'unauthed'

  const isDemoMode = sessionStorage.getItem('aiva_demo_seller') === 'true';

  const refreshUser = useCallback(async () => {
    try {
      const data = await apiRequest('/api/auth/me', { method: 'GET' });
      if (data?.user) {
        setUserState(data.user);
        setStatus('authed');
        return data.user;
      }
    } catch {
      // Not authenticated or backend offline; check demo mode below
    }

    if (sessionStorage.getItem('aiva_demo_seller') === 'true') {
      const demoUser = { fullName: 'Clara', accountType: 'seller', language: 'en' };
      setUserState(demoUser);
      setStatus('authed');
      return demoUser;
    }

    setUserState(null);
    setStatus('unauthed');
    return null;
  }, []);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  const setUser = useCallback((nextUser) => {
    setUserState(nextUser);
    setStatus(nextUser ? 'authed' : 'unauthed');
  }, []);

  const updateUser = useCallback((partial) => {
    setUserState((prev) => (prev ? { ...prev, ...partial } : prev));
  }, []);

  const logout = useCallback(async () => {
    try {
      await apiRequest('/api/auth/logout', { method: 'POST' });
    } catch {
      // Ignore network errors on logout
    }
    sessionStorage.removeItem('aiva_demo_seller');
    setUserState(null);
    setStatus('unauthed');
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, status, isDemoMode, refreshUser, setUser, updateUser, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside <AuthProvider>');
  }
  return ctx;
}
