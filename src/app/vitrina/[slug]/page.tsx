"use client";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import ModalContacto from "@/components/ModalContacto";

export default function VitrinaIndividual() {
  const params = useParams();
  const slug = params?.slug as string;

  const [perfil, setPerfil] = useState<any>(null);
  const [publicaciones, setPublicaciones] = useState<any[]>([]);
  const [cargando, setCargando] = useState(true);
  const [fichaSeleccionada, setFichaSeleccionada] = useState<any>(null);

  useEffect(() => {
    async function cargarVitrina() {
      if (!slug) return;
      const { data: prof } = await supabase
        .from("profiles")
        .select("*")
        .eq("slug", slug)
        .single();

      if (prof) {
        setPerfil(prof);
        const { data: pubs } = await supabase
          .from("listings")
          .select("*")
          .eq("user_id", prof.id)
          .eq("is_active", true)
          .order("created_at", { ascending: false });
        if (pubs) setPublicaciones(pubs);
      }
      setCargando(false);
    }
    cargarVitrina();
  }, [slug]);

  if (cargando) {
    return (
      <div className="min-h-screen bg-[#F8F2E8] flex items-center justify-center text-[#123F49] font-bold">
        Cargando vitrina...
      </div>
    );
  }

  if (!perfil) {
    return (
      <div className="min-h-screen bg-[#F8F2E8] flex flex-col items-center justify-center p-6 text-center">
        <h1 className="text-2xl font-bold text-[#123F49] mb-2">Vitrina no encontrada</h1>
        <p className="text-sm text-[#172B33]/75 mb-4">
          Este enlace no corresponde a ningún negocio o asesor registrado.
        </p>
        <Link href="/" className="bg-[#123F49] text-white px-5 py-2.5 rounded-xl text-sm font-bold">
          Volver al catálogo regional
        </Link>
      </div>
    );
  }

  const rawWa = perfil.whatsapp || "5219531285659";
  const digits = rawWa.replace(/\D/g, "");
  const waFinal = digits.length === 10 ? "521" + digits : digits;

  return (
    <div className="min-h-screen bg-[#F8F2E8] text-[#172B33] flex flex-col">
      <header className="bg-[#123F49] text-white py-10 px-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-6">
          <div>
            <Link href="/" className="text-xs text-[#77A5AD] hover:underline block mb-2">
              ← Volver a Veeñuusavi Regional
            </Link>
            <h1 className="text-3xl font-extrabold text-white">
              {perfil.business_name || perfil.full_name}
            </h1>
            <p className="text-sm text-[#F8F2E8]/80 mt-1">
              Catálogo oficial verificado · Región Mixteca, Oaxaca
            </p>
          </div>
          <a
            href={"https://wa.me" + waFinal}
            target="_blank"
            rel="noreferrer"
            className="bg-[#25D366] text-white font-bold px-6 py-3 rounded-xl text-sm shadow-sm"
          >
            Contactar directo por WhatsApp
          </a>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-6 w-full flex-1">
        <h2 className="text-xl font-bold text-[#123F49] mb-6">
          Catálogo disponible ({publicaciones.length})
        </h2>

        {publicaciones.length === 0 ? (
          <p className="bg-white p-8 rounded-2xl text-center text-sm text-[#172B33]/70 border border-[#77A5AD]/30">
            Este negocio aún no tiene publicaciones activas.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {publicaciones.map((item) => {
              const imgSrc =
                item.images?.[0] && !item.images[0].includes("chatgpt.com")
                  ? item.images[0]
                  : "https://unsplash.com";
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-[#77A5AD]/25 overflow-hidden shadow-sm flex flex-col"
                >
                  <img src={imgSrc} alt={item.title} className="h-48 w-full object-cover" />
                  <div className="p-5 flex flex-col flex-1">
                    <span className="text-[10px] font-bold uppercase text-[#FF955C]">
                      {item.property_type || item.vertical}
                    </span>
                    <h3 className="text-lg font-bold text-[#123F49] mt-0.5 mb-1">{item.title}</h3>
                    {item.price && (
                      <p className="text-xl font-extrabold text-[#123F49] mb-2">
                        ${Number(item.price).toLocaleString("es-MX")} {item.currency}
                      </p>
                    )}
                    <p className="text-xs text-[#172B33]/75 mb-3">📍 {item.location_zone}</p>
                    <p className="text-sm text-[#172B33]/80 line-clamp-3 mb-4 flex-1">
                      {item.description}
                    </p>
                    <div className="flex flex-col gap-2">
                      <Link
                        href={`/ficha/${item.id}`}
                        className="w-full text-center bg-[#F8F2E8] hover:bg-[#eae0cf] text-[#123F49] text-xs font-bold py-2.5 rounded-xl transition"
                      >
                        Ver Ficha Técnica / PDF
                      </Link>
                      <button
                        onClick={() => setFichaSeleccionada(item)}
                        className="w-full text-center bg-[#FF955C] hover:bg-[#e8824b] text-[#172B33] text-xs font-bold py-2.5 rounded-xl transition cursor-pointer"
                      >
                        Solicitar información
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      <ModalContacto ficha={fichaSeleccionada} onClose={() => setFichaSeleccionada(null)} />
    </div>
  );
}
