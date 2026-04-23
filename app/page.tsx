import Link from "next/link";

export default function HomePage() {
  return (
    <main className="shell">
      <section className="hero">
        <div className="panel hero-copy">
          <p className="eyebrow">Client Frontend</p>
          <h1>Next.js app that only talks to your Nest API.</h1>
          <p>
            This frontend stays focused on UI, auth state, route protection, and
            API calls. Backend logic remains in your Nest application.
          </p>
          <div className="actions">
            <Link className="button primary" href="/login">
              Login
            </Link>
            <Link className="button secondary" href="/register">
              Register
            </Link>
          </div>
        </div>
        <div className="panel hero-stats">
          <div className="stat">
            <strong>Client only</strong>
            <span>No Prisma or server-side business logic here.</span>
          </div>
          <div className="stat">
            <strong>Shared API client</strong>
            <span>One fetch helper for auth and protected requests.</span>
          </div>
          <div className="stat">
            <strong>Protected routes</strong>
            <span>Middleware and token helpers keep dashboard pages guarded.</span>
          </div>
        </div>
      </section>
    </main>
  );
}
