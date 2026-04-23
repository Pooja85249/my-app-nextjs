"use client";

import DashboardShell from "@/components/layout/dashboard-shell";
import { useAuth } from "@/features/auth/hooks/use-auth";

export default function DashboardPage() {
  const { user, loading, error, logout } = useAuth();

  return (
    <DashboardShell
      title="Overview"
      eyebrow="Protected Route"
      description="Authenticated frontend view powered by the Nest `/auth/profile` endpoint."
      onLogout={logout}
    >
      {loading ? (
        <p>Loading profile...</p>
      ) : error ? (
        <p className="error">{error}</p>
      ) : (
        <div className="list">
          <p>
            <strong>Email:</strong> {user?.email ?? "-"}
          </p>
          <p>
            <strong>Role:</strong> {user?.role ?? "-"}
          </p>
          <p>
            <strong>User ID:</strong> {user?.id ?? "-"}
          </p>
        </div>
      )}
    </DashboardShell>
  );
}
