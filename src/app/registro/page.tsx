"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default function RegistroPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [categoryRole, setCategoryRole] = useState("propietario");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegistro = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
    });

    if (authError || !authData.user) {
      setError(authError?.message || "No se pudo crear la cuenta.");
      setLoading(false);
      return;
    }

    const baseSlug = (businessName || fullName)
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");
    const uniqueSlug = `${baseSlug}-${Math.floor(100 + Math.random() * 900)}`;

    const { error: profileError } = await supabase.from("profiles").insert([
      {
        id: authData.user.id,
        full_name: fullName,
        business_name: businessName || fullName,
        category_role: categoryRole,
        slug: uniqueSlug,
        whatsapp: whatsapp,
      },
    ]);

    if (profileError) {
      setError(profileError.message);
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
          Crea tu vitrina gratis
        </h1>
        <p className="text-sm text-[#172B33]/75 mb-6">
          Publica propiedades, tu comercio local o tus servicios en Tlaxiaco y la Mixteca.
        </p>

        {error && (
          <div className="bg-rose-50 text-rose-700 text-xs font-semibold p-3 rounded-lg mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleRegistro} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#123F49] mb-1">
              Tipo de perfil
            </label>
            <select
              value={categoryRole}
              onChange={(e) => setCategoryRole(e.target.value)}
              className="w-full bg-[#F8F2E8] rounded-xl px-3 py-2.5 text-sm font-medium outline-none"
            >
              <option value="propietario">Propietario de Terreno / Inmueble</option>
              <option value="bienes_raices">Asesor Inmobiliario</option>
              <option value="comercio_local">Comercio Local / Negocio</option>
              <option value="servicios_profesionales">Servicios Profesionales</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#123F49] mb-1">
              Tu nombre completo
            </label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Ej. Juan Pérez"
              className="w-full border border-[#77A5AD]/40 rounded-xl px-3 py-2.5 text-sm outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#123F49] mb-1">
              Nombre comercial (opcional)
            </label>
            <input
              type="text"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              placeholder="Ej. Ferretería El Centro"
              className="w-full border border-[#77A5AD]/40 rounded-xl px-3 py-2.5 text-sm outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#123F49] mb-1">
              WhatsApp de contacto (10 dígitos)
            </label>
            <input
              type="tel"
              required
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              placeholder="Ej. 9531285659"
              className="w-full border border-[#77A5AD]/40 rounded-xl px-3 py-2.5 text-sm outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#123F49] mb-1">
              Correo electrónico
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="correo@ejemplo.com"
              className="w-full border border-[#77A5AD]/40 rounded-xl px-3 py-2.5 text-sm outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#123F49] mb-1">
              Contraseña (mínimo 6 caracteres)
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-[#77A5AD]/40 rounded-xl px-3 py-2.5 text-sm outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#FF955C] hover:bg-[#e8824b] text-[#172B33] font-bold py-3 rounded-xl text-sm transition cursor-pointer"
          >
            {loading ? "Creando cuenta..." : "Registrarme y entrar"}
          </button>
        </form>

        <p className="text-xs text-center text-[#172B33]/75 mt-5">
          ¿Ya tienes cuenta?{" "}
          <Link href="/login" className="font-bold text-[#123F49] underline">
            Inicia sesión aquí
          </Link>
        </p>
      </div>
    </div>
  );
}
