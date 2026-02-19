"use client";

import { useEffect } from "react";
import { useRouter } from "next/router";

const ROUTES_TO_PREFETCH = ["/", "/login", "/transactions", "/panel"];

/**
 * Preloads main route chunks when the app is idle to speed up navigation.
 */
export function PreloadRoutes() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      ROUTES_TO_PREFETCH.forEach((route) => {
        if (route !== router.pathname) {
          router.prefetch(route);
        }
      });
    }, 1500);
    return () => clearTimeout(timer);
  }, [router]);

  return null;
}
