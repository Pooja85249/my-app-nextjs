"use client";

import Link from "next/link";
import { ReactNode } from "react";

type DashboardShellProps = {
  title: string;
  eyebrow: string;
  description: string;
  onLogout: () => void;
  children: ReactNode;
};

export default function DashboardShell({
  title,
  eyebrow,
  description,
  onLogout,
  children,
}: DashboardShellProps) {
  return (
    <main className="shell">
      <section className="dashboard">
        <aside className="panel sidebar">
          <p className="eyebrow">Navigation</p>
          <h2>Dashboard</h2>
          <nav>
            <Link href="/dashboard">Overview</Link>
            <Link href="/dashboard/profile">Profile</Link>
            <Link href="/dashboard/posts">Posts</Link>
            <Link href="/dashboard/users">Users</Link>
            <Link href="/dashboard/chat">Chat</Link>
          </nav>
          <button className="logout" onClick={onLogout}>
            Logout
          </button>
        </aside>
        <div className="content">
          <header className="page-header">
            <p className="eyebrow">{eyebrow}</p>
            <h1>{title}</h1>
            <p>{description}</p>
          </header>
          <section className="page-card">{children}</section>
        </div>
      </section>
    </main>
  );
}
