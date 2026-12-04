"use client";

import React, { useEffect, useState } from "react";
import { Lock, ShieldCheck } from "lucide-react";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

const STATIC_SESSION_KEY = "sugarkids_static_admin_session";

export default function AdminPage() {
  const [checking, setChecking] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [adminEmail, setAdminEmail] = useState("");
  const [mode, setMode] = useState("demo");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("/api/admin/auth")
      .then(async (r) => {
        if (!r.ok) throw new Error("static");
        const contentType = r.headers.get("content-type") || "";
        if (!contentType.includes("application/json")) throw new Error("static");
        return r.json();
      })
      .then((data) => {
        if (data.authenticated) {
          setAuthenticated(true);
          setAdminEmail(data.email || "admin@sugarkids.cl");
          setMode(data.mode || "demo");
        }
      })
      .catch(() => {
        // Modo demo estático (ej: GitHub Pages)
        try {
          const saved = window.sessionStorage.getItem(STATIC_SESSION_KEY);
          if (saved) {
            setAuthenticated(true);
            setAdminEmail(saved);
            setMode("demo");
          }
        } catch {
          // Ignore storage error
        }
      })
      .finally(() => setChecking(false));
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const contentType = res.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        throw new Error("static");
      }
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "No fue posible iniciar sesión");
      } else {
        setAuthenticated(true);
        setAdminEmail(data.email);
      }
    } catch {
      // Fallback para demostración estática en GitHub Pages
      if (
        email.trim().toLowerCase() === "admin@sugarkids.cl" &&
        password === "sugarkids-admin-2026"
      ) {
        setAuthenticated(true);
        setAdminEmail("admin@sugarkids.cl");
        try {
          window.sessionStorage.setItem(
            STATIC_SESSION_KEY,
            "admin@sugarkids.cl"
          );
        } catch {
          // Ignore storage error
        }
      } else {
        setError("Credenciales incorrectas. Verifica tu correo y contraseña.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/auth", { method: "DELETE" });
    } catch {
      // Ignore in static mode
    }
    try {
      window.sessionStorage.removeItem(STATIC_SESSION_KEY);
    } catch {
      // Ignore
    }
    setAuthenticated(false);
    setEmail("");
    setPassword("");
  };

  if (checking) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center text-sm font-bold text-sugar-muted">
        Verificando acceso seguro...
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center px-4 py-12">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-md bg-white rounded-4xl p-7 sm:p-9 border border-sugar-pink/35 shadow-sugar-lg space-y-5"
        >
          <div className="text-center space-y-2">
            <div className="w-14 h-14 mx-auto rounded-full bg-sugar-pink-light text-sugar-fuchsia flex items-center justify-center">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <h1 className="font-display font-bold text-2xl text-sugar-ink">
              Acceso Administrador
            </h1>
            <p className="text-xs text-sugar-muted">
              Panel privado de gestión para SugarKids – Dulce Infancia
            </p>
          </div>

          {error && (
            <div className="p-3 rounded-2xl bg-red-50 text-red-700 text-xs font-bold text-center">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-sugar-ink mb-1">
              Correo electrónico
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@sugarkids.cl"
              className="w-full px-4 py-2.5 rounded-2xl border border-sugar-pink/40 bg-sugar-cream/50 text-sm focus:outline-none focus:border-sugar-fuchsia"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-sugar-ink mb-1">
              Contraseña
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-2.5 rounded-2xl border border-sugar-pink/40 bg-sugar-cream/50 text-sm focus:outline-none focus:border-sugar-fuchsia"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-sugar-fuchsia hover:bg-sugar-fuchsia-dark text-white font-bold text-sm shadow-sm transition-colors"
          >
            <Lock className="w-4 h-4" />
            {loading ? "Ingresando..." : "Ingresar al panel"}
          </button>

          <p className="text-[11px] text-center text-sugar-muted bg-sugar-cream p-3 rounded-2xl border border-sugar-pink/20">
            Credenciales demo por defecto: <strong>admin@sugarkids.cl</strong> /{" "}
            <strong>sugarkids-admin-2026</strong> (configurables vía variables de entorno).
          </p>
        </form>
      </div>
    );
  }

  return (
    <AdminDashboard
      adminEmail={adminEmail}
      mode={mode}
      onLogout={handleLogout}
    />
  );
}
