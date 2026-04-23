"use client";

import { useState } from "react";
import DashboardShell from "@/components/layout/dashboard-shell";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { useUpdateProfile } from "@/features/auth/hooks/use-profile-mutations";

export default function ProfilePage() {
  const { user, loading, error, logout } = useAuth();
  const updateProfile = useUpdateProfile();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const payload: { email?: string; password?: string } = {};
    if (email.trim()) {
      payload.email = email.trim();
    }
    if (password.trim()) {
      payload.password = password.trim();
    }

    await updateProfile.mutateAsync(payload);
    setPassword("");
  }

  return (
    <DashboardShell
      title="Your account"
      eyebrow="Profile"
      description="Client-only page using the backend profile API."
      onLogout={logout}
    >
      <div className="split">
        <div className="list">
          {loading ? (
            <p>Loading profile...</p>
          ) : error ? (
            <p className="error">{error}</p>
          ) : (
            <>
              <p>
                <strong>Email:</strong> {user?.email ?? "-"}
              </p>
              <p>
                <strong>Role:</strong> {user?.role ?? "-"}
              </p>
              <p>
                <strong>Created At:</strong> {user?.createdAt ?? "-"}
              </p>
            </>
          )}
        </div>
        <form className="form" onSubmit={handleSubmit}>
          <label className="field">
            <span>New email</span>
            <input
              type="email"
              placeholder={user?.email ?? "you@example.com"}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </label>
          <label className="field">
            <span>New password</span>
            <input
              type="password"
              placeholder="Leave blank to keep current password"
              minLength={6}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </label>
          {updateProfile.error instanceof Error ? (
            <p className="error">{updateProfile.error.message}</p>
          ) : null}
          {updateProfile.isSuccess ? (
            <p className="muted">Profile updated successfully.</p>
          ) : null}
          <button
            className="submit"
            type="submit"
            disabled={updateProfile.isPending}
          >
            {updateProfile.isPending ? "Updating..." : "Update profile"}
          </button>
        </form>
      </div>
    </DashboardShell>
  );
}
