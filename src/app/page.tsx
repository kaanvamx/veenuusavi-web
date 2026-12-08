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
    async function cargarCatalogo() {
      const { data } = await supabase
        .from("listings")
        .select("*, profiles(business_name, full_name, whatsapp)")
        .eq("is_active", true)
        .order("created_at", { ascending: false });

      if (data) setPublicaciones(data);
      setCargando(false);
    }
    cargarCatalogo();
  }, []);

  const filtrados = publicaciones.filter((item) => {
    const coincideCat = categoria === "todos" || item.vertical === categoria;
    const texto = busqueda.toLowerCase().trim();
    const coincideTexto =
      !texto ||
      item.title?.toLowerCase().includes(texto) ||
      item.description?.toLowerCase().includes(texto) ||
      item.location_zone?.toLowerCase().includes(texto);
    return coincideCat && coincideTexto;
  });

  return (
    <div className="min-h-screen bg-[#F8F2E8] text-[#172B33] font-sans flex flex-col">
      {/* Barra de Navegación Superior */}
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

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#123F49]">
            <a href="#catalogo" className="hover:text-[#FF955C] transition">
              Catálogo Regional
            </a>
            <a href="#servicios" className="hover:text-[#FF955C] transition">
              Servicios y Certeza
            </a>
            <a href="#migrantes" className="hover:text-[#FF955C] transition">
              Atención a Paisanos
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="text-sm font-semibold text-[#123F49] hover:underline px-3 py-2"
            >
              Entrar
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

      {/* Portada Principal */}
      <section className="bg-[#123F49] text-[#F8F2E8] py-16 lg:py-24 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <span className="inline-block bg-[#172B33] text-[#77A5AD] text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4 border border-[#77A5AD]/30">
            Heroica Ciudad de Tlaxiaco · Región Mixteca
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold text-white leading-tight mb-4">
            Tu patrimonio, con raíces y futuro.
          </h1>
          <p className="text-base sm:text-lg text-[#F8F2E8]/85 max-w-2xl mx-auto mb-10">
            Conectamos familias, propietarios, comercios locales y profesionistas en la Mixteca con información verificable y atención cercana.
          </p>

          {/* Buscador Multi-Rubro */}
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

      {/* Catálogo Dinámico */}
      <section id="catalogo" className="py-14 px-4 max-w-7xl mx-auto w-full">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#123F49]">
              Catálogo Regional Activo
            </h2>
            <p className="text-sm text-[#172B33]/75">
              Publicaciones verificadas de bienes raíces, negocios y especialistas en la Mixteca.
            </p>
          </div>
          <Link
            href="/registro"
            className="text-sm font-bold text-[#123F49] underline hover:text-[#FF955C]"
          >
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
            <p className="text-sm text-[#172B33]/75 mb-4">
              Sé de los primeros en crear tu vitrina gratuita y llegar a clientes en Tlaxiaco y EE. UU.
            </p>
            <Link
              href="/registro"
              className="inline-block bg-[#FF955C] text-[#172B33] font-bold text-sm px-5 py-2.5 rounded-lg"
            >
              Crear mi vitrina ahora
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filtrados.map((item) => {
              const wa = item.profiles?.whatsapp || "5219531285659";
              const msg = encodeURIComponent(
                `Hola, vi "${item.title}" en Veeñuusavi y me gustaría recibir más información.`
              );
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-[#77A5AD]/25 overflow-hidden shadow-sm flex flex-col"
                >
                  <div className="h-48 bg-[#123F49] relative">
                    <img
                      src={
                        item.images?.[0] ||
                        "https://unsplash.com"
                      }
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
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
                      📍 {item.location_zone || "Tlaxiaco, Oaxaca"}{" "}
                      {item.surface_m2 ? `· 📐 ${item.surface_m2} m²` : ""}
                    </p>
                    <p className="text-sm text-[#172B33]/80 line-clamp-3 mb-4 flex-1">
                      {item.description}
                    </p>
                    <a
                      href={`https://wa.me{wa.replace(/\D/g, "")}?text=${msg}`}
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

      {/* Banner Migrantes */}
      <section id="migrantes" className="bg-[#172B33] text-[#F8F2E8] py-14 px-4 mt-auto">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="md:w-2/3">
            <span className="text-xs uppercase tracking-widest text-[#FF955C] font-bold">
              Servicio Especializado a Distancia
            </span>
            <h3 className="text-2xl font-bold text-white mt-1 mb-3">
              ¿Vives en EE. UU. o CDMX y quieres invertir en tu tierra?
            </h3>
            <p className="text-sm text-[#F8F2E8]/80 leading-relaxed">
              Realizamos recorridos en video en tiempo real, levantamiento de comparables, revisión de expedientes y coordinación notarial para que adquieras tu patrimonio con total seguridad desde donde estés.
            </p>
          </div>
          <a
            href="https://wa.me."
            target="_blank"
            rel="noreferrer"
            className="bg-[#FF955C] hover:bg-[#e8824b] text-[#172B33] font-bold px-6 py-3 rounded-xl text-sm transition"
          >
            Agendar asesoría a distancia
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#123F49] text-[#F8F2E8]/80 py-8 px-4 border-t border-[#77A5AD]/20 text-sm">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div>
            <strong className="text-white block text-sm">
              Veeñuusavi Bienes Raíces y Servicios
            </strong>
            <span>Heroica Ciudad de Tlaxiaco, Oaxaca · WhatsApp: 953 128 5659</span>
          </div>
          <div className="flex gap-6">
            <Link href="/registro" className="hover:text-white">
              Publicar gratis
            </Link>
            <Link href="/login" className="hover:text-white">
              Acceso asesores
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
