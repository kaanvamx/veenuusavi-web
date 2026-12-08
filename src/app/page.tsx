"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

interface Listing {
  id: string;
  vertical: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  property_type: string;
  surface_m2: number;
  legal_status: string;
  location_zone: string;
  images: string[];
  profiles?: {
    business_name: string;
    full_name: string;
    whatsapp: string;
  };
}

export default function HomeVeenuusavi() {
  const [busqueda, setBusqueda] = useState("");
  const [categoria, setCategoria] = useState("todos");
  const [publicaciones, setPublicaciones] = useState<Listing[]>([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    supabase
      .from("listings")
      .select("*, profiles(business_name, full_name, whatsapp)")
      .eq("is_active", true)
      .order("created_at", { ascending: false })
      .then(({ data }) => {
        if (data) setPublicaciones(data);
        setCargando(false);
      });
  }, []);

  const filtrados = publicaciones.filter(
    (item) =>
      (categoria === "todos" || item.vertical === categoria) &&
      (!busqueda.trim() ||
        item.title?.toLowerCase().includes(busqueda.toLowerCase()) ||
        item.description?.toLowerCase().includes(busqueda.toLowerCase()) ||
        item.location_zone?.toLowerCase().includes(busqueda.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-[#F8F2E8] text-[#172B33] font-sans flex flex-col">
      <header className="bg-white/95 backdrop-blur-sm border-b border-[#77A5AD]/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <svg width="165" height="54" viewBox="0 0 360 125">
              <circle cx="132" cy="20" r="14" fill="#FF7B39" />
              <path d="M52 65 Q122 15 178 44 Q118 32 52 65 Z" fill="#FF7B39" />
              <circle cx="212" cy="26" r="14" fill="#0B3B45" />
              <path d="M114 70 Q212 10 302 70 Q212 32 114 70 Z" fill="#0B3B45" />
              <text x="180" y="102" textAnchor="middle" fontWeight="800" fontSize="40" fill="#0B3B45">
                Veeñuusavi
              </text>
              <text x="180" y="121" textAnchor="middle" fontWeight="700" fontSize="13" fill="#0B3B45" letterSpacing="5.5">
                BIENES RAÍCES
              </text>
            </svg>
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#123F49]">
            <a href="#catalogo" className="hover:text-[#FF955C] transition">Catálogo</a>
            <a href="#herramientas" className="hover:text-[#FF955C] transition">Herramientas</a>
            <a href="#precios" className="hover:text-[#FF955C] transition">Planes</a>
            <a href="#migrantes" className="hover:text-[#FF955C] transition">Paisanos</a>
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm font-semibold text-[#123F49] hover:underline px-3 py-2">
              Acceso asesores
            </Link>
            <Link
              href="/registro"
              className="bg-[#FF955C] hover:bg-[#e8824b] text-[#172B33] text-sm font-bold px-4 py-2.5 rounded-lg shadow-sm transition"
            >
              Crear mi vitrina gratis
            </Link>
          </div>
        </div>
      </header>

      <section className="bg-[#123F49] text-[#F8F2E8] py-16 lg:py-20 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <span className="inline-block bg-[#172B33] text-[#77A5AD] text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4 border border-[#77A5AD]/30">
            Heroica Ciudad de Tlaxiaco · Región Mixteca
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold text-white leading-tight mb-4">
            Tu patrimonio, con raíces y futuro.
          </h1>
          <p className="text-base sm:text-lg text-[#F8F2E8]/85 max-w-2xl mx-auto mb-10">
            Conectamos familias, propietarios, comercios locales y profesionistas en la Mixteca con información verificable bajo nuestro Semáforo Legal.
          </p>

          <div className="bg-white p-3 rounded-2xl shadow-lg max-w-3xl mx-auto flex flex-col sm:flex-row gap-2 text-[#172B33]">
            <select
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
              className="bg-[#F8F2E8] rounded-xl px-4 py-3 text-sm font-semibold text-[#123F49] focus:outline-none sm:w-56"
            >
              <option value="todos">Todo el Ecosistema</option>
              <option value="inmueble">Terrenos, Lotes y Ranchos</option>
              <option value="comercio">Comercio Local</option>
              <option value="servicio">Servicios Profesionales</option>
            </select>
            <input
              type="text"
              placeholder="Ej. Lote en Tlaxiaco, rancho, topógrafo, ferretería..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              className="flex-1 px-4 py-3 text-sm focus:outline-none"
            />
            <a
              href="#catalogo"
              className="bg-[#FF955C] hover:bg-[#e8824b] text-[#172B33] font-bold px-6 py-3 rounded-xl text-sm transition text-center"
            >
              Buscar
            </a>
          </div>
        </div>
      </section>

      <section className="bg-white border-b border-[#77A5AD]/20 py-6 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <strong className="text-2xl font-extrabold text-[#123F49] block">100%</strong>
            <span className="text-xs text-[#172B33]/75">Revisión bajo Semáforo Legal</span>
          </div>
          <div>
            <strong className="text-2xl font-extrabold text-[#FF955C] block">0%</strong>
            <span className="text-xs text-[#172B33]/75">Comisión en vitrina gratuita</span>
          </div>
          <div>
            <strong className="text-2xl font-extrabold text-[#123F49] block">Directo</strong>
            <span className="text-xs text-[#172B33]/75">Contacto inmediato a WhatsApp</span>
          </div>
          <div>
            <strong className="text-2xl font-extrabold text-[#123F49] block">Mixteca y EE. UU.</strong>
            <span className="text-xs text-[#172B33]/75">Atención local y a distancia</span>
          </div>
        </div>
      </section>

      <section id="catalogo" className="py-14 px-4 max-w-7xl mx-auto w-full">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#123F49]">
              Catálogo Regional Activo
            </h2>
            <p className="text-sm text-[#172B33]/75">
              Propiedades verificadas, comercios locales y profesionistas listos para atenderte.
            </p>
          </div>
          <Link href="/registro" className="text-sm font-bold text-[#123F49] underline hover:text-[#FF955C]">
            + Publicar propiedad o negocio gratis
          </Link>
        </div>

        {cargando ? (
          <p className="text-center py-12 text-sm text-[#123F49]">Cargando publicaciones...</p>
        ) : filtrados.length === 0 ? (
          <div className="bg-white rounded-2xl p-10 text-center border border-[#77A5AD]/25">
            <p className="font-semibold text-[#123F49] mb-2">
              Aún no hay publicaciones en esta categoría.
            </p>
            <Link
              href="/registro"
              className="inline-block bg-[#FF955C] text-[#172B33] font-bold text-sm px-5 py-2.5 rounded-lg mt-2"
            >
              Crear mi vitrina ahora
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filtrados.map((item) => {
              const rawWa = item.profiles?.whatsapp || "5219531285659";
              const digits = rawWa.replace(/\D/g, "");
              const waFinal = digits.length === 10 ? "521" + digits : digits || "5219531285659";
              const msg = encodeURIComponent(
                `Hola, vi "${item.title}" en Veeñuusavi (${item.location_zone || "Tlaxiaco"}) y me gustaría recibir más información.`
              );
              const imgSrc =
                item.images?.[0] && !item.images[0].includes("chatgpt.com")
                  ? item.images[0]
                  : "https://unsplash.com";

              return (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-[#77A5AD]/25 overflow-hidden shadow-sm flex flex-col"
                >
                  <div className="h-48 bg-[#123F49] relative">
                    <img src={imgSrc} alt={item.title} className="w-full h-full object-cover" />
                    <span className="absolute top-3 left-3 bg-[#123F49] text-white text-xs font-bold px-3 py-1 rounded-full uppercase">
                      {item.property_type || item.vertical}
                    </span>
                    {item.vertical === "inmueble" && (
                      <span
                        className={`absolute top-3 right-3 text-white text-xs font-bold px-3 py-1 rounded-full ${
                          item.legal_status === "verde"
                            ? "bg-emerald-600"
                            : item.legal_status === "amarillo"
                            ? "bg-amber-500"
                            : "bg-rose-600"
                        }`}
                      >
                        Semáforo {item.legal_status?.toUpperCase()}
                      </span>
                    )}
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="text-lg font-bold text-[#123F49] mb-1">{item.title}</h3>
                    {item.price && (
                      <p className="text-xl font-extrabold text-[#FF955C] mb-2">
                        ${Number(item.price).toLocaleString("es-MX")} {item.currency}
                      </p>
                    )}
                    <p className="text-xs text-[#172B33]/75 mb-3">
                      📍 {item.location_zone || "Tlaxiaco, Oaxaca"} {item.surface_m2 ? `· 📐 ${item.surface_m2} m²` : ""}
                    </p>
                    <p className="text-sm text-[#172B33]/80 line-clamp-3 mb-4 flex-1">
                      {item.description}
                    </p>
                    <a
                      href={"https://wa.me" + waFinal + "?text=" + msg}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full text-center bg-[#123F49] hover:bg-[#172B33] text-white text-sm font-bold py-2.5 rounded-xl transition"
                    >
                      Contactar por WhatsApp
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <section id="herramientas" className="py-16 px-4 bg-white border-t border-[#77A5AD]/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs uppercase tracking-widest text-[#FF955C] font-bold">
              Herramientas Digitales
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#123F49] mt-1">
              Todo lo que necesitas para vender con certeza en la Mixteca
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#F8F2E8]/60 p-6 rounded-2xl border border-[#77A5AD]/25">
              <div className="font-bold text-[#123F49] text-lg mb-2">01 · Vitrina Digital Propia</div>
              <p className="text-sm text-[#172B33]/80">
                Tu catálogo profesional listo para compartir por WhatsApp y redes sociales sin pagar desarrollo web.
              </p>
            </div>
            <div className="bg-[#F8F2E8]/60 p-6 rounded-2xl border border-[#77A5AD]/25">
              <div className="font-bold text-[#123F49] text-lg mb-2">02 · Semáforo Legal Documental</div>
              <p className="text-sm text-[#172B33]/80">
                Clasificación clara (Verde, Amarillo o Rojo) para dar confianza sobre propiedad privada, sucesión o régimen comunal.
              </p>
            </div>
            <div className="bg-[#F8F2E8]/60 p-6 rounded-2xl border border-[#77A5AD]/25">
              <div className="font-bold text-[#123F49] text-lg mb-2">03 · Contacto Directo sin Intermediarios</div>
              <p className="text-sm text-[#172B33]/80">
                Los clientes te escriben directo a tu WhatsApp con el nombre de la propiedad o servicio que les interesa.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="precios" className="py-16 px-4 max-w-6xl mx-auto w-full">
        <div className="text-center mb-12">
          <span className="text-xs uppercase tracking-widest text-[#FF955C] font-bold">
            Planes Transparentes
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#123F49] mt-1">
            Empieza gratis y crece a tu ritmo
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-7 rounded-2xl border border-[#77A5AD]/30 shadow-sm flex flex-col">
            <span className="text-xs font-bold uppercase text-[#123F49]">Plan Inicial</span>
            <div className="my-3">
              <span className="text-3xl font-extrabold text-[#123F49]">$0</span>
              <span className="text-xs text-[#172B33]/70"> MXN / siempre gratis</span>
            </div>
            <ul className="space-y-2 text-sm text-[#172B33]/85 mb-6 flex-1">
              <li>✓ Hasta 5 publicaciones activas</li>
              <li>✓ Botón directo a tu WhatsApp</li>
              <li>✓ Presencia en el catálogo regional</li>
            </ul>
            <Link
              href="/registro"
              className="w-full text-center bg-[#F8F2E8] hover:bg-[#eae0cf] text-[#123F49] font-bold py-2.5 rounded-xl text-sm transition"
            >
              Crear cuenta gratis
            </Link>
          </div>

          <div className="bg-[#123F49] text-white p-7 rounded-2xl shadow-lg flex flex-col">
            <span className="text-xs font-bold uppercase text-[#FF955C]">Plan Pro · Recomendado</span>
            <div className="my-3">
              <span className="text-3xl font-extrabold text-white">$299</span>
              <span className="text-xs text-[#F8F2E8]/75"> MXN / mes</span>
            </div>
            <ul className="space-y-2 text-sm text-[#F8F2E8]/90 mb-6 flex-1">
              <li>✓ Hasta 30 publicaciones activas</li>
              <li>✓ Insignia de Verificación Veeñuusavi</li>
              <li>✓ Posicionamiento destacado en búsqueda</li>
            </ul>
            <a
              href="https://wa.me."
              target="_blank"
              rel="noreferrer"
              className="w-full text-center bg-[#FF955C] hover:bg-[#e8824b] text-[#172B33] font-bold py-2.5 rounded-xl text-sm transition"
            >
              Solicitar Plan Pro
            </a>
          </div>

          <div className="bg-white p-7 rounded-2xl border border-[#77A5AD]/30 shadow-sm flex flex-col">
            <span className="text-xs font-bold uppercase text-[#123F49]">Plan Inmobiliaria</span>
            <div className="my-3">
              <span className="text-3xl font-extrabold text-[#123F49]">$699</span>
              <span className="text-xs text-[#172B33]/70"> MXN / mes</span>
            </div>
            <ul className="space-y-2 text-sm text-[#172B33]/85 mb-6 flex-1">
              <li>✓ Publicaciones ilimitadas</li>
              <li>✓ Hasta 5 asesores en tu equipo</li>
              <li>✓ Promoción en redes regionales</li>
            </ul>
            <a
              href="https://wa.me."
              target="_blank"
              rel="noreferrer"
              className="w-full text-center bg-[#123F49] hover:bg-[#172B33] text-white font-bold py-2.5 rounded-xl text-sm transition"
            >
              Contactar ventas
            </a>
          </div>
        </div>
      </section>

      <section id="migrantes" className="bg-[#172B33] text-[#F8F2E8] py-14 px-4">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="md:w-2/3">
            <span className="text-xs uppercase tracking-widest text-[#FF955C] font-bold">
              Atención Especializada a Distancia
            </span>
            <h3 className="text-2xl font-bold text-white mt-1 mb-3">
              ¿Vives en EE. UU. o CDMX y quieres invertir en tu tierra?
            </h3>
            <p className="text-sm text-[#F8F2E8]/85 leading-relaxed">
              Realizamos recorridos en video en tiempo real, levantamiento de comparables, revisión de expedientes bajo nuestro Semáforo Legal y coordinación notarial para que adquieras tu patrimonio con total seguridad desde donde estés.
            </p>
          </div>
          <a
            href="https://wa.me."
            target="_blank"
            rel="noreferrer"
            className="bg-[#FF955C] hover:bg-[#e8824b] text-[#172B33] font-bold px-6 py-3 rounded-xl text-sm transition shrink-0"
          >
            Agendar asesoría a distancia
          </a>
        </div>
      </section>

      <footer className="bg-[#123F49] text-[#F8F2E8]/85 py-10 px-4 border-t border-[#77A5AD]/20 text-sm mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div>
            <strong className="text-white block text-base">
              Veeñuusavi Bienes Raíces y Servicios
            </strong>
            <span>Heroica Ciudad de Tlaxiaco, Oaxaca · WhatsApp: 953 128 5659</span>
          </div>
          <div className="flex gap-6 text-xs">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-[#FF955C]">
              Facebook
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-[#FF955C]">
              Instagram
            </a>
            <a href="https://tiktok.com" target="_blank" rel="noreferrer" className="hover:text-[#FF955C]">
              TikTok
            </a>
            <Link href="/login" className="hover:text-[#FF955C]">
              Acceso asesores
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
