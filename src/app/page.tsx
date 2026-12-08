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

  const obtenerUrlWhatsApp = (item: Listing) => {
    const rawWa = item.profiles?.whatsapp || "5219531285659";
    let limpio = rawWa.replace(/\D/g, "");
    if (limpio.length === 10) limpio = "521" + limpio;
    if (!limpio) limpio = "5219531285659";
    const msg = encodeURIComponent(
      `Hola, vi "${item.title}" en Veeñuusavi (${item.location_zone || "Tlaxiaco"}) y me gustaría recibir más información.`
    );
    return `https://wa.me{limpio}?text=${msg}`;
  };

  const obtenerImagenValida = (images?: string[]) => {
    const fallback =
      "https://unsplash.com";
    if (!images || images.length === 0 || !images[0]) return fallback;
    if (images[0].includes("chatgpt.com")) return fallback;
    return images[0];
    };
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

          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-[#123F49]">
            <a href="#catalogo" className="hover:text-[#FF955C] transition">
              Catálogo Regional
            </a>
            <a href="#herramientas" className="hover:text-[#FF955C] transition">
              Herramientas
            </a>
            <Link href="/precios" className="hover:text-[#FF955C] transition">
              Planes y Precios
            </Link>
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
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight mb-4">
            Tu patrimonio, con raíces y futuro.
          </h1>
          <p className="text-base sm:text-lg text-[#F8F2E8]/85 max-w-2xl mx-auto mb-8">
            Tu vitrina en línea, tus clientes y tus propiedades en un solo lugar. Conectamos familias, comercios locales y profesionistas en la Mixteca con certeza documental.
          </p>

          {/* Buscador Multi-Rubro */}
          <div className="bg-white p-3 rounded-2xl shadow-lg max-w-3xl mx-auto flex flex-col sm:flex-row gap-2 text-[#172B33] mb-6">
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

          <p className="text-xs text-[#77A5AD] font-medium">
            ✓ Cuenta gratuita para empezar · ✓ Sin tarjeta de crédito · ✓ Contacto directo por WhatsApp
          </p>
        </div>
      </section>

      {/* Catálogo Dinámico */}
      <section id="catalogo" className="py-16 px-4 max-w-7xl mx-auto w-full">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#123F49]">
              Catálogo Regional Activo
            </h2>
            <p className="text-sm text-[#172B33]/75">
              Propiedades con revisión documental, comercios locales y especialistas en la Mixteca.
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
              Crea tu vitrina gratuita en minutos y llega a compradores en Tlaxiaco y EE. UU.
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
            {filtrados.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-[#77A5AD]/25 overflow-hidden shadow-sm flex flex-col"
              >
                <div className="h-48 bg-[#123F49] relative">
                  <img
                    src={obtenerImagenValida(item.images)}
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
                       href={"https://wa.me/" + (wa.replace(/\D/g, "").length === 10 ? "521" + wa.replace(/\D/g, "") : wa.replace(/\D/g, "")) + "?text=" + msg}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full text-center bg-[#25D366] hover:bg-[#1ebe5d] text-white text-sm font-bold py-2.5 rounded-xl transition shadow-sm"
                    >
                      💬 Contactar por WhatsApp
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Sección: Herramientas del Ecosistema (Estructura Vitrina Raíz adaptada a Veeñuusavi) */}
      <section id="servicios" className="bg-white py-16 px-4 border-y border-[#77A5AD]/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#FF955C]">
              Plataforma Integral Mixteca
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#123F49] mt-1 mb-3">
              Las herramientas de tu negocio, conectadas en un solo lugar
            </h2>
            <p className="text-sm text-[#172B33]/75">
              Publicas una vez y tu propiedad, comercio o servicio aparece en el catálogo regional listo para compartirse por WhatsApp.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#F8F2E8]/60 p-6 rounded-2xl border border-[#77A5AD]/25">
              <div className="w-10 h-10 rounded-xl bg-[#123F49] text-[#FF955C] font-bold flex items-center justify-center mb-4">
                01
              </div>
              <h3 className="text-lg font-bold text-[#123F49] mb-2">
                Semáforo de Certeza Legal
              </h3>
              <p className="text-sm text-[#172B33]/80">
                Cada terreno, lote o rancho muestra su estatus documental (Escritura pública, trámite o revisión agraria) para brindar confianza total al comprador.
              </p>
            </div>

            <div className="bg-[#F8F2E8]/60 p-6 rounded-2xl border border-[#77A5AD]/25">
              <div className="w-10 h-10 rounded-xl bg-[#123F49] text-[#FF955C] font-bold flex items-center justify-center mb-4">
                02
              </div>
              <h3 className="text-lg font-bold text-[#123F49] mb-2">
                Vitrina Digital y WhatsApp Directo
              </h3>
              <p className="text-sm text-[#172B33]/80">
                Comercios de Tlaxiaco y asesores inmobiliarios reciben mensajes directos de clientes interesados sin intermediarios ni comisiones ocultas.
              </p>
            </div>

            <div className="bg-[#F8F2E8]/60 p-6 rounded-2xl border border-[#77A5AD]/25">
              <div className="w-10 h-10 rounded-xl bg-[#123F49] text-[#FF955C] font-bold flex items-center justify-center mb-4">
                03
              </div>
              <h3 className="text-lg font-bold text-[#123F49] mb-2">
                Red de Especialistas Regionales
              </h3>
              <p className="text-sm text-[#172B33]/80">
                Directorio de topógrafos, notarías, arquitectos y gestores agrarios en la Mixteca listos para acompañar cada operación.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sección: Cómo empezar en 3 pasos */}
      <section className="py-16 px-4 max-w-6xl mx-auto w-full">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#123F49]">
            Tu vitrina funcionando hoy, en 3 pasos
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-2xl border border-[#77A5AD]/25 shadow-sm">
            <span className="inline-block bg-[#FF955C] text-[#172B33] font-extrabold text-xs px-3 py-1 rounded-full mb-3">
              Paso 1
            </span>
            <h3 className="text-lg font-bold text-[#123F49] mb-2">Crea tu cuenta gratis</h3>
            <p className="text-sm text-[#172B33]/80">
              Regístrate en menos de 2 minutos como propietario, asesor inmobiliario, comercio local o profesionista.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-[#77A5AD]/25 shadow-sm">
            <span className="inline-block bg-[#FF955C] text-[#172B33] font-extrabold text-xs px-3 py-1 rounded-full mb-3">
              Paso 2
            </span>
            <h3 className="text-lg font-bold text-[#123F49] mb-2">Publica tus fichas</h3>
            <p className="text-sm text-[#172B33]/80">
              Sube tus terrenos, productos o servicios con precio, ubicación, superficie y estatus legal desde tu panel.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-[#77A5AD]/25 shadow-sm">
            <span className="inline-block bg-[#FF955C] text-[#172B33] font-extrabold text-xs px-3 py-1 rounded-full mb-3">
              Paso 3
            </span>
            <h3 className="text-lg font-bold text-[#123F49] mb-2">Recibe clientes por WhatsApp</h3>
            <p className="text-sm text-[#172B33]/80">
              Comparte tu enlace en redes sociales y atiende consultas directas de compradores locales y paisanos en EE. UU.
            </p>
          </div>
        </div>
      </section>

      {/* Sección: Planes y Precios (Inspirado en https://vitrinaraiz.com) */}
      <section id="planes" className="bg-white py-16 px-4 border-t border-[#77A5AD]/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#FF955C]">
              Planes Transparentes
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#123F49] mt-1 mb-2">
              Empieza gratis y crece cuando lo necesites
            </h2>
            <p className="text-sm text-[#172B33]/75">
              Sin plazos forzosos ni letras pequeñas. Elige el plan ideal para tu patrimonio o negocio en la Mixteca.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Plan Gratuito */}
            <div className="bg-[#F8F2E8]/50 p-7 rounded-2xl border border-[#77A5AD]/30 flex flex-col">
              <span className="text-xs font-bold uppercase text-[#123F49]">Cuenta Gratuita</span>
              <div className="my-3">
                <span className="text-3xl font-extrabold text-[#123F49]">$0</span>
                <span className="text-xs text-[#172B33]/70"> MXN / siempre gratis</span>
              </div>
              <p className="text-xs text-[#172B33]/80 mb-5">
                Ideal para propietarios particulares y comercios que inician su presencia digital.
              </p>
              <ul className="space-y-2.5 text-sm text-[#172B33]/85 mb-6 flex-1">
                <li>✓ Hasta 5 publicaciones activas</li>
                <li>✓ Presencia en el Catálogo Regional</li>
                <li>✓ Botón directo a tu WhatsApp</li>
                <li>✓ Panel de administración web</li>
              </ul>
              <Link
                href="/registro"
                className="w-full text-center bg-[#123F49] hover:bg-[#172B33] text-white font-bold py-2.5 rounded-xl text-sm transition"
              >
                Crear mi cuenta gratis
              </Link>
            </div>

            {/* Plan Pro */}
            <div className="bg-[#123F49] text-white p-7 rounded-2xl shadow-lg border-2 border-[#FF955C] flex flex-col relative">
              <span className="absolute -top-3 right-5 bg-[#FF955C] text-[#172B33] text-[11px] font-extrabold uppercase px-3 py-0.5 rounded-full">
                Más elegido
              </span>
              <span className="text-xs font-bold uppercase text-[#FF955C]">Plan Pro · Asesor / Negocio</span>
              <div className="my-3">
                <span className="text-3xl font-extrabold text-white">$299</span>
                <span className="text-xs text-[#F8F2E8]/75"> MXN / mes</span>
              </div>
              <p className="text-xs text-[#F8F2E8]/80 mb-5">
                Para asesores independientes, comercios con catálogo amplio y profesionistas.
              </p>
              <ul className="space-y-2.5 text-sm text-[#F8F2E8]/90 mb-6 flex-1">
                <li>✓ Hasta 30 publicaciones activas</li>
                <li>✓ Verificación de Semáforo Legal</li>
                <li>✓ Posicionamiento destacado en búsquedas</li>
                <li>✓ Soporte prioritario por WhatsApp</li>
              </ul>
              <a
                href="https://wa.me/5219531285659"
                target="_blank"
                rel="noreferrer"
                className="w-full text-center bg-[#FF955C] hover:bg-[#e8824b] text-[#172B33] font-bold py-2.5 rounded-xl text-sm transition"
              >
                Solicitar Plan Pro
              </a>
            </div>

            {/* Plan Agencia */}
            <div className="bg-white p-7 rounded-2xl border border-[#77A5AD]/30 shadow-sm flex flex-col">
              <span className="text-xs font-bold uppercase text-[#123F49]">Plan Inmobiliaria / Equipo</span>
              <div className="my-3">
                <span className="text-3xl font-extrabold text-[#123F49]">$699</span>
                <span className="text-xs text-[#172B33]/70"> MXN / mes</span>
              </div>
              <p className="text-xs text-[#172B33]/75 mb-5">
                Para oficinas inmobiliarias, constructoras o colectivos comerciales.
              </p>
              <ul className="space-y-2.5 text-sm text-[#172B33]/85 mb-6 flex-1">
                <li>✓ Publicaciones ilimitadas</li>
                <li>✓ Hasta 5 asesores en tu equipo</li>
                <li>✓ Asesoría documental y legal prioritaria</li>
                <li>✓ Promoción destacada en redes regionales</li>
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
        </div>
      </section>

      {/* Banner Atención a Paisanos / Migrantes */}
      <section id="migrantes" className="bg-[#172B33] text-[#F8F2E8] py-16 px-4">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="md:w-2/3">
            <span className="text-xs uppercase tracking-widest text-[#FF955C] font-bold">
              Atención Especializada a Distancia
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-white mt-1 mb-3">
              ¿Vives en EE. UU. o CDMX y quieres invertir en tu tierra?
            </h3>
            <p className="text-sm text-[#F8F2E8]/85 leading-relaxed">
              Realizamos recorridos en video en tiempo real, levantamiento de comparables, revisión de expedientes bajo nuestro Semáforo Legal y coordinación notarial para que adquieras tu patrimonio en Tlaxiaco y la Mixteca con total seguridad desde donde estés.
            </p>
          </div>
          <a
            href="https://wa.me/5219531285659"
            target="_blank"
            rel="noreferrer"
            className="bg-[#FF955C] hover:bg-[#e8824b] text-[#172B33] font-bold px-6 py-3.5 rounded-xl text-sm transition shrink-0"
          >
            Agendar asesoría por WhatsApp
          </a>
        </div>
      </section>

      {/* Preguntas Frecuentes (FAQ) */}
      <section className="py-16 px-4 max-w-4xl mx-auto w-full">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#123F49]">
            Preguntas Frecuentes
          </h2>
          <p className="text-sm text-[#172B33]/75 mt-1">
            Respuestas claras sobre cómo funciona Veeñuusavi para compradores, propietarios y negocios.
          </p>
        </div>

        <div className="space-y-4">
          <details className="bg-white p-5 rounded-2xl border border-[#77A5AD]/30 group">
            <summary className="font-bold text-[#123F49] cursor-pointer text-sm">
              ¿Realmente es gratis crear mi vitrina y publicar?
            </summary>
            <p className="text-sm text-[#172B33]/80 mt-3 leading-relaxed">
              Sí. La cuenta gratuita no tiene fecha de vencimiento ni requiere tarjeta. Puedes publicar hasta 5 propiedades, productos o servicios y recibir mensajes directos a tu WhatsApp sin pagar comisiones por contacto.
            </p>
          </details>

          <details className="bg-white p-5 rounded-2xl border border-[#77A5AD]/30 group">
            <summary className="font-bold text-[#123F49] cursor-pointer text-sm">
              ¿Qué significa el Semáforo Legal en los terrenos y ranchos?
            </summary>
            <p className="text-sm text-[#172B33]/80 mt-3 leading-relaxed">
              Es nuestro filtro de transparencia documental para la región Mixteca: <strong>Verde</strong> indica propiedad privada con escritura pública lista; <strong>Amarillo</strong> indica documentación en proceso de regularización o sucesión; y <strong>Rojo</strong> señala régimen comunal o ejidal que requiere validación de asamblea.
            </p>
          </details>

          <details className="bg-white p-5 rounded-2xl border border-[#77A5AD]/30 group">
            <summary className="font-bold text-[#123F49] cursor-pointer text-sm">
              ¿Cómo me llegan los clientes interesados?
            </summary>
            <p className="text-sm text-[#172B33]/80 mt-3 leading-relaxed">
              Cada tarjeta incluye un botón directo a tu número de WhatsApp con un mensaje prellenado con el nombre de tu propiedad o producto, además de registrar tus prospectos en tu panel de control.
            </p>
          </details>
        </div>
      </section>

      {/* Pie de página completo */}
      <footer className="bg-[#123F49] text-[#F8F2E8]/85 py-12 px-4 border-t border-[#77A5AD]/20 text-sm mt-auto">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <strong className="text-white text-lg font-extrabold block mb-2">
              Veeñuusavi Bienes Raíces y Servicios
            </strong>
            <p className="text-xs text-[#F8F2E8]/75 max-w-md leading-relaxed">
              Ecosistema digital de la Heroica Ciudad de Tlaxiaco y la Región Mixteca. Conectamos patrimonio inmobiliario con certeza documental, comercio local y profesionistas verificados.
            </p>
          </div>

          <div>
            <strong className="text-white text-xs uppercase tracking-wider block mb-3">
              Plataforma
            </strong>
            <ul className="space-y-2 text-xs">
              <li><a href="#catalogo" className="hover:text-[#FF955C]">Catálogo Regional</a></li>
              <li><a href="#herramientas" className="hover:text-[#FF955C]">Herramientas</a></li>
              <li><a href="#precios" className="hover:text-[#FF955C]">Planes y Precios</a></li>
              <li><Link href="/registro" className="hover:text-[#FF955C]">Crear vitrina gratis</Link></li>
            </ul>
          </div>

          <div>
            <strong className="text-white text-xs uppercase tracking-wider block mb-3">
              Contacto y Redes
            </strong>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="https://wa.me" target="_blank" rel="noreferrer" className="hover:text-[#FF955C]">
                  WhatsApp: 953 128 5659
                </a>
              </li>
              <li>
                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-[#FF955C]">
                  Facebook Oficial
                </a>
              </li>
              <li>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-[#FF955C]">
                  Instagram
                </a>
              </li>
              <li>
                <a href="https://tiktok.com" target="_blank" rel="noreferrer" className="hover:text-[#FF955C]">
                  TikTok
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-6 border-t border-[#77A5AD]/20 flex flex-col sm:flex-row justify-between items-center text-xs text-[#F8F2E8]/60 gap-2">
          <span>© 2026 Veeñuusavi Bienes Raíces y Servicios · Tlaxiaco, Oaxaca.</span>
          <span>Certeza documental · Comercio local · Atención a paisanos</span>
        </div>
      </footer>
    </div>
  );
}
