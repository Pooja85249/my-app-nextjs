"use client";

import { create } from "zustand";
import {
  clearAuthTokens,
  getAccessToken,
  setAuthTokens,
} from "@/lib/storage";

type AuthState = {
  token: string | null;
  setToken: (accessToken: string, refreshToken?: string) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  token: getAccessToken(),
  setToken: (accessToken, refreshToken) => {
    setAuthTokens(accessToken, refreshToken);
    set({ token: accessToken });
  },
  logout: () => {
    clearAuthTokens();
    set({ token: null });
    window.location.href = "/login";
  },
}));
