"use client";

import { useEffect, useMemo, useState } from "react";
import { AlertTriangle } from "lucide-react";
import { useAuthStore } from "@/store/auth-store";

export const SessionTimeoutBanner = () => {
  const { sessionExpiresAt, user } = useAuthStore();
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(interval);
  }, []);

  const remainingMinutes = useMemo(() => {
    if (!sessionExpiresAt || !user) return null;
    const diff = sessionExpiresAt - now;
    return Math.max(0, Math.floor(diff / 1000 / 60));
  }, [sessionExpiresAt, user, now]);

  if (remainingMinutes === null || remainingMinutes > 5) {
    return null;
  }

  return (
    <div className="bg-amber-50">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-6 py-2 text-sm text-amber-700">
        <AlertTriangle className="h-4 w-4" />
        <p>
          Session ends in {remainingMinutes} minute
          {remainingMinutes === 1 ? "" : "s"}. Continue activity to stay signed
          in.
        </p>
      </div>
    </div>
  );
};

