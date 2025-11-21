"use client";

import { create } from "zustand";
import {
  fetchAuthSession,
  fetchUserAttributes,
  getCurrentUser,
  signOut,
} from "aws-amplify/auth";
import { initAmplify } from "@/lib/amplify";

export type AppUser = {
  username: string;
  email?: string;
  name?: string;
};

type AuthScreen = "signIn" | "signUp" | "forgotPassword";

interface AuthState {
  authScreen: AuthScreen;
  setAuthScreen: (s: AuthScreen) => void;
  sessionExpiresAt: number | null;
  updateSessionExpiry: () => void;
  user: AppUser | null;
  isInitialized: boolean;
  loadUser: () => Promise<void>;
  clearUser: () => Promise<void>;
}

export const SESSION_TIMEOUT_MS = 30 * 60 * 1000;

export const useAuthStore = create<AuthState>((set) => ({
  authScreen: "signIn",
  setAuthScreen: (s) => set({ authScreen: s }),
  sessionExpiresAt: null,
  updateSessionExpiry: () => set({
    sessionExpiresAt: Date.now() + SESSION_TIMEOUT_MS
  }),
  user: null,
  isInitialized: false,

  async loadUser() {
    try {
      initAmplify();

      const current = await getCurrentUser();

      const session = await fetchAuthSession();

      let email: string | undefined;
      let name: string | undefined;

      if (session.tokens?.idToken) {
        const payload = session.tokens.idToken.payload;
        email = payload.email as string | undefined;
        name = payload.name as string | undefined;
      } else {
        try {
          const attributes = await fetchUserAttributes();
          email = attributes.email;
          name = attributes.name;
        } catch (attrError) { }
      }

      set({
        user: {
          username: current.username,
          email,
          name,
        },
        isInitialized: true,
      });
    } catch (err) {
      set({ user: null, isInitialized: true });
    }
  },

  async clearUser() {
    try {
      await signOut({ global: true });
    } catch (err) {
      console.error("Sign out error:", err);
    }

    set({ user: null, isInitialized: false });
  },
}));
