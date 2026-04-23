"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { clearAuthTokens, getAccessToken } from "@/lib/storage";

export type Profile = {
  id: number;
  email: string;
  role: string | null;
  profileImage?: string | null;
  createdAt?: string;
};

const PROFILE_QUERY_KEY = ["auth", "profile"];

export const useAuth = () => {
  const queryClient = useQueryClient();
  const hasToken = !!getAccessToken();

  const profileQuery = useQuery<Profile>({
    queryKey: PROFILE_QUERY_KEY,
    queryFn: () => api<Profile>("/auth/profile"),
    enabled: hasToken,
    retry: false,
  });

  if (profileQuery.error && hasToken) {
    clearAuthTokens();
  }

  const logout = () => {
    clearAuthTokens();
    queryClient.clear();
    window.location.href = "/login";
  };

  return {
    user: profileQuery.data ?? null,
    loading: hasToken ? profileQuery.isLoading : false,
    isLoggedIn: !!profileQuery.data,
    error: profileQuery.error instanceof Error ? profileQuery.error.message : "",
    logout,
    refetch: profileQuery.refetch,
  };
};
