"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default function PanelUsuario() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [tab, setTab] = useState<"publicaciones" | "prospectos">("publicaciones");
  const [misPublicaciones, setMisPublicaciones] = useState<any[]>([]);
  const [misLeads, setMisLeads] = useState<any[]>([]);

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
  const [subiendoFoto, setSubiendoFoto] = useState(false);

  const handleSubirFoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setSubiendoFoto(true);
    const ext = file.name.split(".").pop();
    const fileName = Date.now() + "." + ext;
    const { error } = await supabase.storage.from("propiedades").upload(fileName, file);
    if (!error) {
      const { data } = supabase.storage.from("propiedades").getPublicUrl(fileName);
      setImageUrl(data.publicUrl);
    }
    setSubiendoFoto(false);
  };
  useEffect(() => {
    async function cargarSesion() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push("/login");
        return;
      }
      setUser(user);

      const { data: prof } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();
      setProfile(prof);

      cargarDatos(user.id);
    }
    cargarSesion();
  }, [router]);

  async function cargarDatos(userId: string) {
    const { data: pubs } = await supabase
      .from("listings")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });
    if (pubs) setMisPublicaciones(pubs);

    const { data: leadsData } = await supabase
      .from("leads")
      .select("*, listings(title)")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });
    if (leadsData) setMisLeads(leadsData);
  }

  const handlePublicar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setGuardando(true);

    const { error } = await supabase.from("listings").insert([
      {
        user_id: user.id,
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

    if (!error) {
      setTitle("");
      setDescription("");
      setPrice("");
      setSurfaceM2("");
      setImageUrl("");
      cargarDatos(user.id);
    }
    setGuardando(false);
  };

  const handleEliminar = async (id: string) => {
    await supabase.from("listings").delete().eq("id", id);
    if (user) cargarDatos(user.id);
  };

  const handleCambiarEtapaLead = async (leadId: string, nuevaEtapa: string) => {
    await supabase.from("leads").update({ stage: nuevaEtapa }).eq("id", leadId);
    if (user) cargarDatos(user.id);
  };
    const handleEliminarLead = async (leadId: string) => {
    await supabase.from("leads").delete().eq("id", leadId);
    if (user) cargarDatos(user.id);
  };

  const handleCerrarSesion = async () => {
    await supabase.auth.signOut();
    router.push("/");
  };
  return (
    <div className="min-h-screen bg-[#F8F2E8] text-[#172B33]">
      <header className="bg-[#123F49] text-white px-6 py-4 flex flex-wrap justify-between items-center gap-4">
        <div>
          <span className="font-extrabold text-lg">Veeñuusavi Panel</span>
          <span className="text-xs block text-[#77A5AD]">
            {profile?.business_name || profile?.full_name}
          </span>
        </div>
        <div className="flex gap-4 items-center text-sm">
          <Link href="/" className="hover:underline">
            Ver portada pública
            </Link>
          {profile?.slug && (
            <Link
              href={"/vitrina/" + profile.slug}
              className="hover:underline text-[#FF955C] font-bold"
            >
              Mi vitrina pública
            </Link>
          )}
          <button
            onClick={handleCerrarSesion}
            className="bg-[#FF955C] text-[#172B33] font-bold px-3 py-1.5 rounded-lg text-xs cursor-pointer"
          >
            Salir
          </button>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 pt-6 flex gap-3">
        <button
          onClick={() => setTab("publicaciones")}
          className={`px-4 py-2 rounded-xl text-sm font-bold cursor-pointer transition ${
            tab === "publicaciones"
              ? "bg-[#123F49] text-white"
              : "bg-white text-[#123F49] border border-[#77A5AD]/30"
          }`}
        >
          Mis Publicaciones ({misPublicaciones.length})
        </button>
        <button
          onClick={() => setTab("prospectos")}
          className={`px-4 py-2 rounded-xl text-sm font-bold cursor-pointer transition ${
            tab === "prospectos"
              ? "bg-[#FF955C] text-[#172B33]"
              : "bg-white text-[#123F49] border border-[#77A5AD]/30"
          }`}
        >
          Prospectos CRM ({misLeads.length})
        </button>
      </div>

      {tab === "prospectos" ? (
        <main className="max-w-5xl mx-auto p-6">
          <div className="bg-white p-6 rounded-2xl border border-[#77A5AD]/30 shadow-sm">
            <h2 className="text-xl font-bold text-[#123F49] mb-1">
              Clientes Interesados (CRM)
            </h2>
            <p className="text-xs text-[#172B33]/75 mb-6">
              Aquí aparecen los prospectos que dejaron sus datos en tus publicaciones.
            </p>

            {misLeads.length === 0 ? (
              <p className="text-sm text-[#172B33]/70 py-8 text-center bg-[#F8F2E8]/50 rounded-xl">
                Aún no tienes prospectos registrados. Cuando un visitante envíe el formulario en tus fichas, aparecerá aquí.
              </p>
            ) : (
              <div className="space-y-4">
                {misLeads.map((lead) => {
                  const telLimpio = (lead.client_phone || "").replace(/\D/g, "");
                  const waLink = telLimpio.length === 10 ? "521" + telLimpio : telLimpio;
                  return (
                    <div
                      key={lead.id}
                      className="p-4 rounded-xl border border-[#77A5AD]/30 bg-[#F8F2E8]/40 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
                    >
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <strong className="text-base text-[#123F49]">{lead.client_name}</strong>
                          {lead.is_migrant && (
                            <span className="bg-[#123F49] text-[#FF955C] text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                              Paisano EE. UU. / CDMX
                            </span>
                          )}
                        </div>
                        <p className="text-xs font-semibold text-[#172B33]/80 mt-0.5">
                          Tel: {lead.client_phone} · Interés: {lead.listings?.title || "Consulta general"}
                        </p>
                        {lead.notes && (
                          <p className="text-xs text-[#172B33]/75 mt-1 italic">"{lead.notes}"</p>
                        )}
                      </div>

                      <div className="flex items-center gap-2 w-full sm:w-auto">
                        <select
                          value={lead.stage || "contacto"}
                          onChange={(e) => handleCambiarEtapaLead(lead.id, e.target.value)}
                          className="bg-white border border-[#77A5AD]/40 rounded-lg px-2.5 py-1.5 text-xs font-bold text-[#123F49] outline-none"
                        >
                          <option value="contacto">1. Nuevo contacto</option>
                          <option value="calificacion">2. Calificado</option>
                          <option value="visita">3. Visita / Videollamada</option>
                          <option value="propuesta">4. Propuesta</option>
                          <option value="cierre">5. Cierre / Vendido</option>
                        </select>
                        <a
                          href={"https://wa.me/" + waLink}
                          target="_blank"
                          rel="noreferrer"
                          className="bg-[#25D366] text-white font-bold px-3 py-1.5 rounded-lg text-xs"
                        >
                          WhatsApp
                        </a>
                          <button
                          onClick={() => handleEliminarLead(lead.id)}
                          className="text-xs text-rose-600 font-bold hover:underline cursor-pointer px-2"
                        >
                          Borrar
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </main>
      ) : (
        <main className="max-w-5xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-2xl border border-[#77A5AD]/30 shadow-sm">
            <h2 className="text-xl font-bold text-[#123F49] mb-4">+ Nueva publicación</h2>
            <form onSubmit={handlePublicar} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-[#123F49] mb-1">Categoría</label>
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
                <label className="block text-xs font-bold text-[#123F49] mb-1">Título</label>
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
                    <label className="block text-xs font-bold text-[#123F49] mb-1">Tipo de inmueble</label>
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
                    <label className="block text-xs font-bold text-[#123F49] mb-1">Semáforo Certeza</label>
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
                  <label className="block text-xs font-bold text-[#123F49] mb-1">Precio MXN (opcional)</label>
                  <input
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="Ej. 350000"
                    className="w-full border border-[#77A5AD]/40 rounded-xl px-3 py-2 text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#123F49] mb-1">Superficie m² (opcional)</label>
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
                <label className="block text-xs font-bold text-[#123F49] mb-1">Ubicación / Zona</label>
                <input
                  type="text"
                  value={locationZone}
                  onChange={(e) => setLocationZone(e.target.value)}
                  className="w-full border border-[#77A5AD]/40 rounded-xl px-3 py-2 text-sm outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#123F49] mb-1">Enlace de foto (URL pública)</label>
                                <input
                  type="file"
                  accept="image/*"
                  onChange={handleSubirFoto}
                  className="w-full text-xs text-[#123F49] mb-2 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-[#123F49] file:text-white cursor-pointer"
                />
                {subiendoFoto && (
                  <p className="text-xs text-[#FF955C] font-bold mb-1">Subiendo foto...</p>
                )}
                <input
                  type="url"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full border border-[#77A5AD]/40 rounded-xl px-3 py-2 text-sm outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#123F49] mb-1">Descripción</label>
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
                      <h3 className="font-bold text-sm text-[#123F49] mt-1">{item.title}</h3>
                      <p className="text-xs text-[#172B33]/70">
                        {item.location_zone}{" "}
                        {item.price ? `· $${Number(item.price).toLocaleString("es-MX")} MXN` : ""}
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
      )}
    </div>
  );
}
