"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function handleRegister(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setPending(true);

    try {
      await api("/auth/register", {
        method: "POST",
        body: JSON.stringify(form),
        skipAuth: true,
      });
      router.push("/login");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed");
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="centered">
      <div className="panel auth-card">
        <p className="eyebrow">Create Account</p>
        <h1>Register</h1>
        <form className="form" onSubmit={handleRegister}>
          <label className="field">
            <span>Email</span>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </label>
          <label className="field">
            <span>Password</span>
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              minLength={6}
              required
            />
          </label>
          {error ? <p className="error">{error}</p> : null}
          <button className="submit" type="submit" disabled={pending}>
            {pending ? "Please wait..." : "Register"}
          </button>
        </form>
      </div>
    </main>
  );
}
