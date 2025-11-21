"use client";

import { PropsWithChildren, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth-store";
import { Button } from "@/components/ui/button";

export const ProtectedShell = ({ children }: PropsWithChildren) => {
  const { user, clearUser, isInitialized } = useAuthStore();
  const loadUser = useAuthStore((s) => s.loadUser);

  const router = useRouter();

  useEffect(() => {
    loadUser();
  }, [loadUser]);

  useEffect(() => {
    if (isInitialized && !user) {
      router.replace("/");
    }
  }, [router, user, isInitialized]);

  if (!isInitialized) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-slate-50">
        <div className="rounded-lg border border-slate-200 bg-white p-8 text-center shadow-sm">
          <p className="text-sm text-slate-600">Loading…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div>
            <p className="text-sm text-slate-500">Signed in as</p>
            <p className="text-base font-medium text-slate-900">
              {user?.name ?? user?.username}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => router.push("/")}>
              Home
            </Button>
            <Button variant="ghost" onClick={() => router.push("/upload")}>
              Uploads
            </Button>
            <Button variant="outline" onClick={() => router.push("/dashboard")}>
              Dashboard
            </Button>
            <Button variant="ghost" onClick={clearUser}>
              Sign out
            </Button>
          </div>
        </div>
      </div>
      <main className="mx-auto max-w-6xl px-6 py-10">{children}</main>
    </div>
  );
};
