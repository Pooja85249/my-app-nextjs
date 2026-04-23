"use client";

import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";

type User = {
  id: number;
  email: string;
  role: string | null;
};

export const useUsers = () => {
  const query = useQuery<User[]>({
    queryKey: ["users", "list"],
    queryFn: () => api<User[]>("/auth/users"),
  });

  return {
    users: query.data ?? [],
    loading: query.isLoading,
    error: query.error instanceof Error ? query.error.message : "",
    refetch: query.refetch,
  };
};
