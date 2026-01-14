import { useState } from "react";
import { API_URL } from "../config";

export default function AuthForm({ onSuccess }) {
  const [mode, setMode] = useState("login"); // login | register
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    try {
      // REGISTER
      if (mode === "register") {
        const res = await fetch(`${API_URL}/auth/register`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, password }),
        });

        const data = await res.json();
        if (!res.ok) return alert(data.message || "Register gagal");

        alert("Register sukses ✅ silahkan login");
        setMode("login");
        return;
      }

      // LOGIN
      const res = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) return alert(data.message || "Login gagal");

      localStorage.setItem("token", data.token);
      alert("Login sukses ✅");

      onSuccess?.();
    } catch (err) {
      alert("Terjadi error, coba lagi");
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="container"
      style={{ minHeight: "100vh", display: "grid", placeItems: "center" }}
    >
      <div
        className="card"
        style={{
          width: "100%",
          maxWidth: 440,
          padding: 22,
          maxHeight: "82vh",
          overflow: "auto",
        }}
      >
        {/* HEADER */}
        <div>
          <div className="badge">Sistem Peminjaman Buku</div>
          <h1 className="title" style={{ marginTop: 12 }}>
            {mode === "login" ? "Login" : "Register"}
          </h1>
          <p className="subtitle">
            Masuk untuk mengelola data buku dan stok dengan aman.
          </p>
        </div>

        <hr className="hr" />

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: 12 }}
        >
          {mode === "register" && (
            <div>
              <div style={{ fontSize: 13, color: "var(--muted-dark)", marginBottom: 6 }}>
                Nama
              </div>
              <input
                id="name"
                name="name"
                className="input"
                placeholder="Masukkan nama..."
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
              />
            </div>
          )}

          <div>
            <div style={{ fontSize: 13, color: "var(--muted-dark)", marginBottom: 6 }}>
              Email
            </div>
            <input
              id="email"
              name="email"
              className="input"
              placeholder="contoh@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </div>

          <div>
            <div style={{ fontSize: 13, color: "var(--muted-dark)", marginBottom: 6 }}>
              Password
            </div>
            <input
              id="password"
              name="password"
              className="input"
              placeholder="••••••••"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete={mode === "login" ? "current-password" : "new-password"}
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? "Loading..." : mode === "login" ? "Login" : "Register"}
          </button>
        </form>

        {/* ✅ SWITCH MODE: STICKY ALWAYS VISIBLE */}
        <div className="authFixedSwitch">
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => setMode(mode === "login" ? "register" : "login")}
            style={{ width: "100%" }}
          >
            {mode === "login"
              ? "Belum punya akun? Register"
              : "Udah punya akun? Login"}
          </button>
        </div>

        <div
          style={{
            marginTop: 14,
            textAlign: "center",
            color: "var(--muted-dark)",
            fontSize: 13,
          }}
        >
          Built for PWEB — by Naditya
        </div>
      </div>
    </div>
  );
}
