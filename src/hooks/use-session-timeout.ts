"use client";

import { useEffect, useRef } from "react";
import { useAuthStore } from "@/store/auth-store";

export const useSessionTimeout = () => {
  const user = useAuthStore((s) => s.user);
  const updateSessionExpiry = useAuthStore((s) => s.updateSessionExpiry);
  const sessionExpiresAt = useAuthStore((s) => s.sessionExpiresAt);
  const clearUser = useAuthStore((s) => s.clearUser);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!user) return;

    const activityEvents = [
      "click",
      "mousemove",
      "keydown",
      "scroll",
      "touchstart",
    ];

    const refresh = () => updateSessionExpiry();

    activityEvents.forEach((evt) =>
      window.addEventListener(evt, refresh)
    );

    return () => {
      activityEvents.forEach((evt) =>
        window.removeEventListener(evt, refresh)
      );
    };
  }, [user, updateSessionExpiry]);

  useEffect(() => {
    if (!user || !sessionExpiresAt) {
      if (timerRef.current) clearTimeout(timerRef.current);
      return;
    }

    const timeLeft = Math.max(sessionExpiresAt - Date.now(), 0);

    if (timerRef.current) clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      clearUser();
    }, timeLeft);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [user, sessionExpiresAt, clearUser]);
};
