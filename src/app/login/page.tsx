"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const { error: loginError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (loginError) {
      setError("Correo o contraseña incorrectos.");
      setLoading(false);
      return;
    }

    router.push("/panel");
  };

  return (
    <div className="min-h-screen bg-[#F8F2E8] flex items-center justify-center p-4">
      <div className="bg-white max-w-md w-full rounded-2xl shadow-md border border-[#77A5AD]/30 p-8">
        <Link href="/" className="text-xs font-bold text-[#123F49] hover:underline">
          ← Volver al inicio
        </Link>
        <h1 className="text-2xl font-extrabold text-[#123F49] mt-3 mb-1">
          Entrar a mi panel
        </h1>
        <p className="text-sm text-[#172B33]/75 mb-6">
          Administra tus publicaciones y prospectos en Veeñuusavi.
        </p>

        {error && (
          <div className="bg-rose-50 text-rose-700 text-xs font-semibold p-3 rounded-lg mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#123F49] mb-1">
              Correo electrónico
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-[#77A5AD]/40 rounded-xl px-3 py-2.5 text-sm outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#123F49] mb-1">
              Contraseña
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-[#77A5AD]/40 rounded-xl px-3 py-2.5 text-sm outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#123F49] hover:bg-[#172B33] text-white font-bold py-3 rounded-xl text-sm transition cursor-pointer"
          >
            {loading ? "Entrando..." : "Iniciar sesión"}
          </button>
        </form>

        <p className="text-xs text-center text-[#172B33]/75 mt-5">
          ¿Aún no tienes cuenta?{" "}
          <Link href="/registro" className="font-bold text-[#123F49] underline">
            Crear mi vitrina gratis
          </Link>
        </p>
      </div>
    </div>
  );
}
