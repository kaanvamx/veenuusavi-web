"use client";
import React, { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function SeccionReferidos() {
  const [nombreReferidor, setNombreReferidor] = useState("");
  const [telReferidor, setTelReferidor] = useState("");
  const [tipoOperacion, setTipoOperacion] = useState("Venta de propiedad");
  const [ubicacionTerreno, setUbicacionTerreno] = useState("");
  const [datosDueno, setDatosDueno] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [mostrarModal, setMostrarModal] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [destinoAsignado, setDestinoAsignado] = useState("");
  const [resumenWhatsApp, setResumenWhatsApp] = useState("");

  async function handleEnviarReferido(e: React.FormEvent) {
    e.preventDefault();
    setEnviando(true);
    setErrorMsg("");

    // 1. Obtener perfil del dueño/administrador como respaldo principal
    const { data: duenoProfile } = await supabase
      .from("profiles")
      .select("id, business_name, full_name")
      .order("created_at", { ascending: true })
      .limit(1)
      .single();

    let asesorAsignadoId: string | null = duenoProfile?.id || null;
    let etiquetaDestino = "Oficina Central Veeñuusavi (Para asignación directa)";

    // 2. Buscar asesor más cercano según la ubicación/zona registrada
    const zonaBusqueda = ubicacionTerreno.trim();
    if (zonaBusqueda) {
      const { data: cercanos } = await supabase
        .from("listings")
        .select("user_id, location_zone, profiles(business_name, full_name)")
        .ilike("location_zone", `%${zonaBusqueda}%`)
        .limit(1);

      if (cercanos && cercanos.length > 0 && cercanos[0].user_id) {
        asesorAsignadoId = cercanos[0].user_id;
        const prof: any = cercanos[0].profiles;
        const nombreAsesor = prof?.business_name || prof?.full_name || "Asesor de zona";
        etiquetaDestino = `Asesor cercano en ${cercanos[0].location_zone} (${nombreAsesor})`;
      }
    }

    const notaCompleta = `[REFERIDO · COMISIÓN 0.5% AL CIERRE] Operación: ${tipoOperacion} | Ubicación: ${ubicacionTerreno} | Asignación: ${etiquetaDestino} | Detalles: ${datosDueno}`;

    const { error } = await supabase.from("leads").insert([
      {
        user_id: asesorAsignadoId,
        client_name: `${nombreReferidor} (Referidor · 0.5%)`,
        client_phone: telReferidor,
        is_migrant: false,
        stage: "contacto",
        notes: notaCompleta,
      },
    ]);

    setEnviando(false);

    if (error) {
      setErrorMsg("No se pudo guardar en este momento: " + error.message);
      return;
    }

    const msgWa = encodeURIComponent(
      `Hola Veeñuusavi, acabo de registrar un REFERIDO (0.5% al cierre):\n• Referidor: ${nombreReferidor} (${telReferidor})\n• Tipo: ${tipoOperacion}\n• Ubicación: ${ubicacionTerreno}\n• Asignado a: ${etiquetaDestino}`
    );

    setResumenWhatsApp(msgWa);
    setDestinoAsignado(etiquetaDestino);
    setMostrarModal(true);
    setNombreReferidor("");
    setTelReferidor("");
    setUbicacionTerreno("");
    setDatosDueno("");
  }

  return (
    <section id="referidos" className="py-16 px-4 bg-[#F8F2E8] border-t border-[#77A5AD]/25">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div>
          <span className="inline-block bg-[#123F49] text-[#FF955C] text-xs font-bold uppercase tracking-widest px-3.5 py-1 rounded-full mb-3">
            Programa de Aliados Locales · 0.5% de Comisión
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#123F49] leading-tight mb-4">
            ¿Conoces a alguien que venda o compre? Refiérelo y gana el 0.5%.
          </h2>
          <p className="text-sm sm:text-base text-[#172B33]/85 mb-6 leading-relaxed">
            No necesitas ser asesor inmobiliario. Si sabes de un terreno, casa o rancho en venta, o conoces a un comprador interesado en Tlaxiaco y la Mixteca, regístralo aquí. Al concretarse el pago y cierre de la operación, recibes automáticamente tu <strong>0.5% de comisión</strong>.
          </p>

          <div className="space-y-3 text-sm text-[#123F49] font-medium">
            <div className="flex items-center gap-3">
              <span className="w-7 h-7 rounded-full bg-[#FF955C] text-[#172B33] font-extrabold flex items-center justify-center text-xs shrink-0">
                1
              </span>
              <span>Indica si refieres una <strong>venta</strong> o un <strong>comprador</strong> y su ubicación.</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-7 h-7 rounded-full bg-[#FF955C] text-[#172B33] font-extrabold flex items-center justify-center text-xs shrink-0">
                2
              </span>
              <span>El sistema lo asigna al <strong>asesor más cercano</strong> o directo a la oficina central de Veeñuusavi.</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-7 h-7 rounded-full bg-[#FF955C] text-[#172B33] font-extrabold flex items-center justify-center text-xs shrink-0">
                3
              </span>
              <span>Al concretarse el pago de la operación, cobras tu <strong>0.5% de comisión</strong>.</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#77A5AD]/30 shadow-sm">
          <h3 className="text-lg font-extrabold text-[#123F49] mb-1">
            Registrar referido (Venta o Compra)
          </h3>
          <p className="text-xs text-[#172B33]/70 mb-5">
            Comisión garantizada del 0.5% al concretarse el pago · Asignación automática por zona.
          </p>

          {errorMsg && (
            <div className="bg-rose-50 border border-rose-200 text-rose-700 p-3 rounded-xl text-xs mb-4 font-semibold">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleEnviarReferido} className="space-y-3.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#123F49] mb-1">
                  Tu nombre (Quien refiere)
                </label>
                <input
                  type="text"
                  required
                  value={nombreReferidor}
                  onChange={(e) => setNombreReferidor(e.target.value)}
                  placeholder="Ej. Carlos Mendoza"
                  className="w-full border border-[#77A5AD]/40 rounded-xl px-3 py-2 text-sm outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#123F49] mb-1">
                  Tu WhatsApp (10 dígitos)
                </label>
                <input
                  type="tel"
                  required
                  value={telReferidor}
                  onChange={(e) => setTelReferidor(e.target.value)}
                  placeholder="Ej. 9531234567"
                  className="w-full border border-[#77A5AD]/40 rounded-xl px-3 py-2 text-sm outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#123F49] mb-1">
                  Tipo de referido
                </label>
                <select
                  value={tipoOperacion}
                  onChange={(e) => setTipoOperacion(e.target.value)}
                  className="w-full bg-[#F8F2E8] rounded-xl px-3 py-2 text-sm font-semibold text-[#123F49] outline-none"
                >
                  <option value="Venta de propiedad">Alguien que VENDE propiedad</option>
                  <option value="Compra de propiedad">Alguien que COMPRA propiedad</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#123F49] mb-1">
                  Ubicación / Zona de interés
                </label>
                <input
                  type="text"
                  required
                  value={ubicacionTerreno}
                  onChange={(e) => setUbicacionTerreno(e.target.value)}
                  placeholder="Ej. Tlaxiaco, Barrio San Pedro..."
                  className="w-full border border-[#77A5AD]/40 rounded-xl px-3 py-2 text-sm outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#123F49] mb-1">
                Datos del propietario o comprador y características
              </label>
              <textarea
                rows={3}
                required
                value={datosDueno}
                onChange={(e) => setDatosDueno(e.target.value)}
                placeholder="Nombre, teléfono del contacto y detalles del terreno o presupuesto de compra..."
                className="w-full border border-[#77A5AD]/40 rounded-xl px-3 py-2 text-sm outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={enviando}
              className="w-full bg-[#FF955C] hover:bg-[#e8824b] text-[#172B33] font-bold py-3 rounded-xl text-sm transition cursor-pointer shadow-sm"
            >
              {enviando ? "Registrando referido..." : "Registrar referido (0.5% al cierre)"}
            </button>
          </form>
        </div>
      </div>

      {mostrarModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white max-w-md w-full rounded-2xl p-6 shadow-2xl border border-[#77A5AD]/30 text-center relative">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-3 text-2xl font-bold">
              ✓
            </div>
            <h3 className="text-xl font-extrabold text-[#123F49] mb-2">
              ¡Referido enviado con éxito!
            </h3>
            <p className="text-sm text-[#172B33]/80 mb-3">
              Tu información quedó registrada en nuestro sistema para garantizar tu <strong>0.5% de comisión</strong> al concretarse el pago de la operación.
            </p>
            <div className="bg-[#F8F2E8] p-3 rounded-xl text-xs text-[#123F49] font-semibold mb-4">
              Asignación: {destinoAsignado}
            </div>
            <div className="flex flex-col gap-2">
              <a
                href={"https://wa.me/5219531285659?text=" + resumenWhatsApp}
                target="_blank"
                rel="noreferrer"
                className="w-full bg-[#25D366] text-white font-bold py-2.5 rounded-xl text-sm"
              >
                Notificar ahora por WhatsApp
              </a>
              <button
                onClick={() => setMostrarModal(false)}
                className="w-full bg-[#123F49] text-white font-bold py-2.5 rounded-xl text-sm cursor-pointer"
              >
                Aceptar y cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
