"use client";

import { useEffect, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { LOGOUT_INTENT_KEY, getRoleRedirectPath, useAuthStore } from "@/src/store";
import type { UserRole } from "@/src/types/dto/auth.dto";
import { PageLoader } from "@/src/components/ui/loader";

const subscribeToHydration = (onChange: () => void) => useAuthStore.persist.onFinishHydration(onChange);
const getHydrated = () => useAuthStore.persist.hasHydrated();
const getServerHydrated = () => false;

type AuthGuardProps = {
  requiredRole: UserRole;
  children: React.ReactNode;
  fallback?: React.ReactNode;
};

export function AuthGuard({ requiredRole, children, fallback }: AuthGuardProps) {
  const router = useRouter();
  const token = useAuthStore((state) => state.token);
  const role = useAuthStore((state) => state.role);
  // "Not ready" on the server and during hydration (so the first render matches the static HTML),
  // then re-renders as soon as the persisted session has been read from storage.
  const isHydrated = useSyncExternalStore(subscribeToHydration, getHydrated, getServerHydrated);

  useEffect(() => {
    if (!useAuthStore.persist.hasHydrated()) {
      void useAuthStore.persist.rehydrate();
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    if (!token || !role) {
      const hasLogoutIntent =
        typeof window !== "undefined" && window.sessionStorage.getItem(LOGOUT_INTENT_KEY) === "1";

      router.replace(hasLogoutIntent ? "/" : "/login");
      return;
    }

    if (role !== requiredRole) {
      router.replace(getRoleRedirectPath(role));
    }
  }, [isHydrated, token, role, requiredRole, router]);

  if (!isHydrated) {
    return fallback ?? <PageLoader fullScreen label="Preparing your workspace" />;
  }

  if (!token || !role || role !== requiredRole) {
    // A redirect is on its way; keep the loader up instead of flashing an empty page.
    return fallback ?? <PageLoader fullScreen label="Redirecting" />;
  }

  return <>{children}</>;
}
