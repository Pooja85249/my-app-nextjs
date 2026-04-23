"use client";

import { useState } from "react";
import DashboardShell from "@/components/layout/dashboard-shell";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { useCreatePost } from "@/features/posts/hooks/use-post-mutations";

export default function PostsPage() {
  const { logout } = useAuth();
  const createPost = useCreatePost();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await createPost.mutateAsync({ title, content });
    setTitle("");
    setContent("");
  }

  return (
    <DashboardShell
      title="Create post"
      eyebrow="Mutation Example"
      description="This form sends data to the Nest `/post/create` endpoint."
      onLogout={logout}
    >
      <form className="form" onSubmit={handleSubmit}>
        <label className="field">
          <span>Title</span>
          <input
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            required
          />
        </label>
        <label className="field">
          <span>Content</span>
          <input
            type="text"
            value={content}
            onChange={(event) => setContent(event.target.value)}
            required
          />
        </label>
        {createPost.error instanceof Error ? (
          <p className="error">{createPost.error.message}</p>
        ) : null}
        {createPost.isSuccess ? (
          <p className="muted">Post created successfully.</p>
        ) : null}
        <button
          className="submit"
          type="submit"
          disabled={createPost.isPending}
        >
          {createPost.isPending ? "Creating..." : "Create post"}
        </button>
      </form>
    </DashboardShell>
  );
}
