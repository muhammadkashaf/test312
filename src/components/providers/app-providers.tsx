"use client";

import { PropsWithChildren, useEffect } from "react";
import { Hub } from "aws-amplify/utils";
import { initAmplify } from "@/lib/amplify";
import { useAuthStore } from "@/store/auth-store";
import { useSessionTimeout } from "@/hooks/use-session-timeout";

export const AppProviders = ({ children }: PropsWithChildren) => {
  const loadUser = useAuthStore((state) => state.loadUser);

  useSessionTimeout();

  useEffect(() => {
    initAmplify();
    loadUser();

    const listener = Hub.listen("auth", (data) => {
      if (data.payload.event === "signedIn") {
        loadUser();
      }
      if (data.payload.event === "signedOut") {
        loadUser();
      }
    });

    return () => listener();
  }, [loadUser]);

  return children;
};
