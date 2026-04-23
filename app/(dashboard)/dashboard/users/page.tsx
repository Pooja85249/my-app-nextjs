"use client";

import DashboardShell from "@/components/layout/dashboard-shell";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { useDeleteUser } from "@/features/users/hooks/use-user-mutations";
import { useUsers } from "@/features/users/hooks/use-users";

export default function UsersPage() {
  const { user, logout } = useAuth();
  const { users, loading, error } = useUsers();
  const deleteUser = useDeleteUser();
  const isAdmin = user?.role === "admin";

  async function handleDelete(id: number) {
    await deleteUser.mutateAsync(id);
  }

  return (
    <DashboardShell
      title="User management"
      eyebrow="Admin"
      description="Delete a user through the Nest admin endpoint."
      onLogout={logout}
    >
      {!isAdmin ? (
        <p className="error">This page is for admin users only.</p>
      ) : loading ? (
        <p>Loading users...</p>
      ) : error ? (
        <p className="error">{error}</p>
      ) : (
        <>
          {deleteUser.error instanceof Error ? (
            <p className="error">{deleteUser.error.message}</p>
          ) : null}
          <table className="users-table">
            <thead>
              <tr>
                <th>Email</th>
                <th>Role</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((currentUser) => (
                <tr key={currentUser.id}>
                  <td>{currentUser.email}</td>
                  <td>{currentUser.role ?? "user"}</td>
                  <td>
                    <button
                      className="danger-button"
                      onClick={() => handleDelete(currentUser.id)}
                      disabled={deleteUser.isPending}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </DashboardShell>
  );
}
