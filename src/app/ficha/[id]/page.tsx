"use client";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default function FichaTecnicaPDF() {
  const params = useParams();
  const id = params?.id as string;
  const [item, setItem] = useState<any>(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    async function cargarFicha() {
      if (!id) return;
      const { data } = await supabase
        .from("listings")
        .select("*, profiles(business_name, full_name, whatsapp)")
        .eq("id", id)
        .single();
      if (data) setItem(data);
      setCargando(false);
    }
    cargarFicha();
  }, [id]);

  if (cargando) {
    return <div className="p-10 text-center font-bold text-[#123F49]">Generando ficha técnica...</div>;
  }

  if (!item) {
    return <div className="p-10 text-center">Publicación no encontrada.</div>;
  }

  const rawWa = item.profiles?.whatsapp || "5219531285659";
  const digits = rawWa.replace(/\D/g, "");
  const waFinal = digits.length === 10 ? "521" + digits : digits;
  const imgSrc =
    item.images?.[0] && !item.images[0].includes("chatgpt.com")
      ? item.images[0]
      : "https://unsplash.com";

  return (
    <div className="min-h-screen bg-[#F8F2E8] py-8 px-4 text-[#172B33]">
      <div className="max-w-3xl mx-auto mb-4 flex justify-between items-center print:hidden">
        <Link href="/" className="text-sm font-bold text-[#123F49] hover:underline">
          ← Volver al catálogo
        </Link>
        <button
          onClick={() => window.print()}
          className="bg-[#123F49] hover:bg-[#172B33] text-white font-bold px-5 py-2.5 rounded-xl text-sm cursor-pointer shadow-sm"
        >
          🖨️ Descargar / Imprimir Ficha PDF
        </button>
      </div>

      <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl border border-[#77A5AD]/30 shadow-sm print:shadow-none print:border-0">
        <div className="flex justify-between items-center border-b border-[#77A5AD]/30 pb-4 mb-6">
          <div>
            <strong className="text-xl font-extrabold text-[#123F49] block">
              Veeñuusavi Bienes Raíces y Servicios
            </strong>
            <span className="text-xs text-[#172B33]/75">
              Ficha Técnica Oficial · Heroica Ciudad de Tlaxiaco, Oaxaca
            </span>
          </div>
          <span className="bg-[#F8F2E8] text-[#123F49] text-xs font-bold px-3 py-1.5 rounded-lg uppercase">
            {item.property_type || item.vertical}
          </span>
        </div>

        <img
          src={imgSrc}
          alt={item.title}
          className="w-full h-72 object-cover rounded-xl mb-6"
        />

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-extrabold text-[#123F49]">{item.title}</h1>
            <p className="text-sm text-[#172B33]/80 mt-1">📍 {item.location_zone}</p>
          </div>
          {item.price && (
            <div className="text-left sm:text-right">
              <span className="text-xs text-[#172B33]/60 block">Precio de lista</span>
              <strong className="text-2xl font-extrabold text-[#FF955C]">
                ${Number(item.price).toLocaleString("es-MX")} {item.currency}
              </strong>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 bg-[#F8F2E8]/60 p-4 rounded-xl mb-6 text-sm">
          <div>
            <span className="text-xs text-[#172B33]/65 block">Superficie</span>
            <strong>{item.surface_m2 ? `${item.surface_m2} m²` : "Consultar"}</strong>
          </div>
          <div>
            <span className="text-xs text-[#172B33]/65 block">Semáforo Certeza Legal</span>
            <strong className="uppercase">{item.legal_status || "Verificado"}</strong>
          </div>
          <div>
            <span className="text-xs text-[#172B33]/65 block">Asesor / Negocio</span>
            <strong>{item.profiles?.business_name || item.profiles?.full_name || "Veeñuusavi"}</strong>
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-sm font-bold uppercase text-[#123F49] mb-2">
            Descripción y Características
          </h2>
          <p className="text-sm text-[#172B33]/85 leading-relaxed whitespace-pre-line">
            {item.description}
          </p>
        </div>

        <div className="border-t border-[#77A5AD]/30 pt-4 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-[#172B33]/75">
          <span>Contacto directo: WhatsApp {rawWa} · veenuusavi-web.vercel.app</span>
          <a
            href={"https://wa.me" + waFinal}
            target="_blank"
            rel="noreferrer"
            className="bg-[#25D366] text-white font-bold px-4 py-2 rounded-lg print:hidden"
          >
            Contactar por WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
