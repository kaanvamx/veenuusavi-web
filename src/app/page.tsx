"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default function PanelUsuario() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [misPublicaciones, setMisPublicaciones] = useState<any[]>([]);
  const [vertical, setVertical] = useState("inmueble");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [propertyType, setPropertyType] = useState("Lote");
  const [surfaceM2, setSurfaceM2] = useState("");
  const [legalStatus, setLegalStatus] = useState("verde");
  const [locationZone, setLocationZone] = useState("Tlaxiaco, Oaxaca");
  const [imageUrl, setImageUrl] = useState("");
  const [guardando, setGuardando] = useState(false);
  const [mensajeError, setMensajeError] = useState("");

  useEffect(() => {
    async function cargarSesion() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push("/login");
        return;
      }
      setUser(user);

      let { data: prof } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

      if (!prof) {
        const { data: nuevoProf } = await supabase
          .from("profiles")
          .insert([
            {
              id: user.id,
              full_name: user.email?.split("@")[0] || "Usuario Veeñuusavi",
              business_name: "Veeñuusavi Bienes Raíces",
              category_role: "bienes_raices",
              slug: `perfil-${user.id.slice(0, 6)}`,
              whatsapp: "5219531285659",
            },
          ])
          .select()
          .single();
        prof = nuevoProf;
      }

      setProfile(prof);
      cargarLista(user.id);
    }
    cargarSesion();
  }, [router]);

  async function cargarLista(userId: string) {
    const { data } = await supabase
      .from("listings")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });
    if (data) setMisPublicaciones(data);
  }

  const handlePublicar = async (e: React.FormEvent) => {
    e.preventDefault();
    setMensajeError("");

    const { data: { user: currentUser } } = await supabase.auth.getUser();
    if (!currentUser) {
      setMensajeError("Tu sesión expiró. Cierra sesión y vuelve a entrar.");
      return;
    }

    setGuardando(true);

    const { error } = await supabase.from("listings").insert([
      {
        user_id: currentUser.id,
        vertical,
        title,
        description,
        price: price ? Number(price) : null,
        property_type: vertical === "inmueble" ? propertyType : vertical,
        surface_m2: surfaceM2 ? Number(surfaceM2) : null,
        legal_status: legalStatus,
        location_zone: locationZone,
        images: imageUrl ? [imageUrl] : [],
      },
    ]);

    if (error) {
      setMensajeError("Error al publicar: " + error.message);
      setGuardando(false);
      return;
    }

    setTitle("");
    setDescription("");
    setPrice("");
    setSurfaceM2("");
    setImageUrl("");
    await cargarLista(currentUser.id);
    setGuardando(false);
  };

  const handleEliminar = async (id: string) => {
    await supabase.from("listings").delete().eq("id", id);
    if (user) cargarLista(user.id);
  };

  const handleCerrarSesion = async () => {
    await supabase.auth.signOut();
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-[#F8F2E8] text-[#172B33]">
      <header className="bg-[#123F49] text-white px-6 py-4 flex justify-between items-center">
        <div>
          <span className="font-extrabold text-lg">Veeñuusavi Panel</span>
          <span className="text-xs block text-[#77A5AD]">
            {profile?.business_name || profile?.full_name || user?.email}
          </span>
        </div>
        <div className="flex gap-4 items-center text-sm">
          <Link href="/" className="hover:underline">
            Ver portada pública
          </Link>
          <button
            onClick={handleCerrarSesion}
            className="bg-[#FF955C] text-[#172B33] font-bold px-3 py-1.5 rounded-lg text-xs cursor-pointer"
          >
            Salir
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl border border-[#77A5AD]/30 shadow-sm">
          <h2 className="text-xl font-bold text-[#123F49] mb-4">
            + Nueva publicación
          </h2>

          {mensajeError && (
            <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold p-3 rounded-xl mb-4">
              {mensajeError}
            </div>
          )}

          <form onSubmit={handlePublicar} className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-[#123F49] mb-1">
                Categoría
              </label>
              <select
                value={vertical}
                onChange={(e) => setVertical(e.target.value)}
                className="w-full bg-[#F8F2E8] rounded-xl px-3 py-2 text-sm font-medium outline-none"
              >
                <option value="inmueble">Bienes Raíces (Terreno, Lote, Rancho)</option>
                <option value="comercio">Comercio Local / Producto</option>
                <option value="servicio">Servicio Profesional</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#123F49] mb-1">
                Título
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ej. Lote plano en Col. Guadalupe, Tlaxiaco"
                className="w-full border border-[#77A5AD]/40 rounded-xl px-3 py-2 text-sm outline-none"
              />
            </div>

            {vertical === "inmueble" && (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#123F49] mb-1">
                    Tipo de inmueble
                  </label>
                  <select
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    className="w-full bg-[#F8F2E8] rounded-xl px-3 py-2 text-sm outline-none"
                  >
                    <option value="Lote">Lote</option>
                    <option value="Terreno">Terreno</option>
                    <option value="Rancho">Rancho</option>
                    <option value="Hectárea">Hectárea</option>
                    <option value="Casa">Casa</option>
                    <option value="Local">Local</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#123F49] mb-1">
                    Semáforo Certeza
                  </label>
                  <select
                    value={legalStatus}
                    onChange={(e) => setLegalStatus(e.target.value)}
                    className="w-full bg-[#F8F2E8] rounded-xl px-3 py-2 text-sm outline-none"
                  >
                    <option value="verde">Verde (Escritura / Listo)</option>
                    <option value="amarillo">Amarillo (En trámite)</option>
                    <option value="rojo">Rojo (Revisión agraria)</option>
                  </select>
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#123F49] mb-1">
                  Precio MXN (opcional)
                </label>
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="Ej. 350000"
                  className="w-full border border-[#77A5AD]/40 rounded-xl px-3 py-2 text-sm outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#123F49] mb-1">
                  Superficie m² (opcional)
                </label>
                <input
                  type="number"
                  value={surfaceM2}
                  onChange={(e) => setSurfaceM2(e.target.value)}
                  placeholder="Ej. 250"
                  className="w-full border border-[#77A5AD]/40 rounded-xl px-3 py-2 text-sm outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#123F49] mb-1">
                Ubicación / Zona
              </label>
              <input
                type="text"
                value={locationZone}
                onChange={(e) => setLocationZone(e.target.value)}
                className="w-full border border-[#77A5AD]/40 rounded-xl px-3 py-2 text-sm outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#123F49] mb-1">
                Enlace de foto (URL pública)
              </label>
              <input
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://..."
                className="w-full border border-[#77A5AD]/40 rounded-xl px-3 py-2 text-sm outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#123F49] mb-1">
                Descripción
              </label>
              <textarea
                rows={3}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Detalles, colindancias, servicios disponibles..."
                className="w-full border border-[#77A5AD]/40 rounded-xl px-3 py-2 text-sm outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={guardando}
              className="w-full bg-[#FF955C] hover:bg-[#e8824b] text-[#172B33] font-bold py-2.5 rounded-xl text-sm transition cursor-pointer"
            >
              {guardando ? "Publicando..." : "Publicar ahora"}
            </button>
          </form>
        </div>

        <div>
          <h2 className="text-xl font-bold text-[#123F49] mb-4">
            Mis publicaciones ({misPublicaciones.length})
          </h2>
          {misPublicaciones.length === 0 ? (
            <p className="text-sm text-[#172B33]/70 bg-white p-6 rounded-2xl border border-[#77A5AD]/30">
              Aún no has subido publicaciones. Usa el formulario de la izquierda para publicar tu primera ficha.
            </p>
          ) : (
            <div className="space-y-3">
              {misPublicaciones.map((item) => (
                <div
                  key={item.id}
                  className="bg-white p-4 rounded-xl border border-[#77A5AD]/30 flex justify-between items-center gap-3"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase bg-[#F8F2E8] text-[#123F49] px-2 py-0.5 rounded">
                      {item.property_type || item.vertical}
                    </span>
                    <h3 className="font-bold text-sm text-[#123F49] mt-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#172B33]/70">
                      {item.location_zone} {item.price ? `· $${Number(item.price).toLocaleString("es-MX")} MXN` : ""}
                    </p>
                  </div>
                  <button
                    onClick={() => handleEliminar(item.id)}
                    className="text-xs text-rose-600 font-bold hover:underline cursor-pointer"
                  >
                    Borrar
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
