"use client";

import { useEffect } from "react";
import { useRouter } from "next/router";
import { useAuth } from "../../presentation/providers/AuthProvider";
import routes from "../../../lib/routes";

const PROTECTED_PATHS = [routes.cadastro, routes.transacoes];

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (loading) return;
    const path = router.pathname;
    const isProtected = PROTECTED_PATHS.some((p) => path === p || path.startsWith(p + "/"));
    if (isProtected && !user) {
      router.replace(routes.login + "?redirect=" + encodeURIComponent(path));
    }
  }, [loading, user, router.pathname, router]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-gray-900">
        <p className="text-gray-600 dark:text-gray-400">Carregando...</p>
      </div>
    );
  }

  return <>{children}</>;
}
