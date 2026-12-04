"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(""); setBusy(true);
    try {
      const response = await fetch("/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ username, password }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Tidak dapat masuk.");
      const next = searchParams.get("next");
      router.replace(next?.startsWith("/admin") ? next : "/admin"); router.refresh();
    } catch (reason) { setError(reason instanceof Error ? reason.message : "Tidak dapat masuk."); }
    finally { setBusy(false); }
  }

  return <form className="login-form" onSubmit={submit}><label>Nama pengguna<input autoComplete="username" required value={username} onChange={(event) => setUsername(event.target.value)} /></label><label>Kata sandi<input type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} /></label>{error && <p className="login-error" role="alert">{error}</p>}<button className="save-button" type="submit" disabled={busy}>{busy ? "Memeriksa..." : "Login"}</button></form>;
}