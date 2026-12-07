'use client';

import { createContext, useContext, useSyncExternalStore } from 'react';
import {
  getMockAuthSnapshot,
  getMockSession,
  mockGoogleSignIn,
  mockSignIn,
  mockSignOut,
  mockSignUp,
  subscribeMockAuth,
} from '@/lib/auth/mockAuth';

const AuthContext = createContext(null);
const getServerSnapshot = () => '';

export default function AuthProvider({ children }) {
  const snapshot = useSyncExternalStore(subscribeMockAuth, getMockAuthSnapshot, getServerSnapshot);
  const session = snapshot ? getMockSession() : null;

  return (
    <AuthContext.Provider value={{
      session,
      status: snapshot ? (session ? 'authenticated' : 'unauthenticated') : 'loading',
      signIn: mockSignIn,
      signUp: mockSignUp,
      signInWithGoogle: mockGoogleSignIn,
      signOut: mockSignOut,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}