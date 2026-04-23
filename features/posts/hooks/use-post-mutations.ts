"use client";

import { useMutation } from "@tanstack/react-query";
import { api } from "@/lib/api";

type WrappedResponse<T> = {
  message: string;
  data: T;
};

type CreatePostPayload = {
  title: string;
  content: string;
};

export function useCreatePost() {
  return useMutation({
    mutationFn: (payload: CreatePostPayload) =>
      api<WrappedResponse<unknown>>("/post/create", {
        method: "POST",
        body: JSON.stringify(payload),
      }),
  });
}
