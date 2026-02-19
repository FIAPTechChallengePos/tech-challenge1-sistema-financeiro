"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { User, AuthSession } from "../../domain/entities/user.entity";
import { MockAuthService } from "../../infrastructure/auth/mock-auth.service";
import { encrypt, decrypt } from "../../shared/utils/encryption";

const STORAGE_KEY = "auth_session";
const ENCRYPTION_SECRET =
  typeof process !== "undefined" && process.env.NEXT_PUBLIC_ENCRYPTION_KEY
    ? process.env.NEXT_PUBLIC_ENCRYPTION_KEY
    : "";

const authService = new MockAuthService();

export interface AuthContextValue {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function getStorage(): Storage | null {
  if (typeof window === "undefined") return null;
  try {
    return window.sessionStorage;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const logout = useCallback(() => {
    const storage = getStorage();
    if (storage) storage.removeItem(STORAGE_KEY);
    setUser(null);
  }, []);

  useEffect(() => {
    const storage = getStorage();
    if (!storage) {
      setLoading(false);
      return;
    }
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) {
      setLoading(false);
      return;
    }
    decrypt(raw, ENCRYPTION_SECRET)
      .then((json) => {
        const session: AuthSession = JSON.parse(json);
        if (session.expiresAt < Date.now()) {
          storage.removeItem(STORAGE_KEY);
          setUser(null);
          return;
        }
        authService.validateToken(session.token).then((u) => setUser(u ?? null));
      })
      .catch(() => {
        storage.removeItem(STORAGE_KEY);
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const login = useCallback(
    async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
      try {
        const session = await authService.login(email, password);
        if (!session) {
          return { success: false, error: "Credenciais incorretas." };
        }
        const storage = getStorage();
        if (storage) {
          const json = JSON.stringify(session);
          const encrypted = await encrypt(json, ENCRYPTION_SECRET);
          storage.setItem(STORAGE_KEY, encrypted);
        }
        setUser(session.user);
        return { success: true };
      } catch (e) {
        return {
          success: false,
          error: e instanceof Error ? e.message : "Erro ao fazer login.",
        };
      }
    },
    []
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      loading,
      login,
      logout,
      isAuthenticated: !!user,
    }),
    [user, loading, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const contexto = useContext(AuthContext);
  if (!contexto) {
    throw new Error("Erro ao autenticar usuário");
  }
  return contexto;
}
