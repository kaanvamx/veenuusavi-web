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
  const [enviado, setEnviado] = useState(false);
  const [destinoAsignado, setDestinoAsignado] = useState("");

  async function handleEnviarReferido(e: React.FormEvent) {
    e.preventDefault();
    setEnviando(true);

    // 1. Buscar asesor más cercano según la ubicación/zona registrada en listings
    const zonaBusqueda = ubicacionTerreno.trim();
    let asesorAsignadoId: string | null = null;
    let etiquetaDestino = "Asignación General (Oficina Central Veeñuusavi)";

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
    if (!error) {
      setDestinoAsignado(etiquetaDestino);
      setEnviado(true);
      setNombreReferidor("");
      setTelReferidor("");
      setUbicacionTerreno("");
      setDatosDueno("");
    }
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
              <span>El sistema lo asigna al <strong>asesor más cercano a la zona</strong> (o a asignación general).</span>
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

          {enviado ? (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-5 rounded-xl text-sm">
              <strong className="block text-base mb-1">¡Referido registrado y asignado!</strong>
              <p className="text-xs mb-2">
                <strong>Ruta de atención:</strong> {destinoAsignado}
              </p>
              <p className="text-xs">
                Tu derecho al <strong>0.5% de comisión al cierre y pago</strong> quedó respaldado con fecha y hora en nuestro CRM.
              </p>
              <button
                onClick={() => setEnviado(false)}
                className="block mt-3 text-xs font-bold underline cursor-pointer"
              >
                Registrar otro referido
              </button>
            </div>
          ) : (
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
                {enviando ? "Asignando referido..." : "Registrar referido (0.5% al cierre)"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
