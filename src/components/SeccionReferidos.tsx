"use client";
import React, { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function SeccionReferidos() {
  const [nombreReferidor, setNombreReferidor] = useState("");
  const [telReferidor, setTelReferidor] = useState("");
  const [ubicacionTerreno, setUbicacionTerreno] = useState("");
  const [datosDueno, setDatosDueno] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [enviado, setEnviado] = useState(false);

  async function handleEnviarReferido(e: React.FormEvent) {
    e.preventDefault();
    setEnviando(true);

    const { data: adminProfile } = await supabase
      .from("profiles")
      .select("id")
      .limit(1)
      .single();

    const notaCompleta = `[REFERIDO DE PROPIEDAD] Ubicación: ${ubicacionTerreno} | Datos del dueño/terreno: ${datosDueno}`;

    const { error } = await supabase.from("leads").insert([
      {
        user_id: adminProfile?.id || null,
        client_name: `${nombreReferidor} (Referidor)`,
        client_phone: telReferidor,
        is_migrant: false,
        stage: "contacto",
        notes: notaCompleta,
      },
    ]);

    setEnviando(false);
    if (!error) {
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
            Programa de Aliados Locales
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#123F49] leading-tight mb-4">
            ¿Sabes de un terreno o casa en venta? Refiérelo y gana comisión.
          </h2>
          <p className="text-sm sm:text-base text-[#172B33]/85 mb-6 leading-relaxed">
            No necesitas ser asesor inmobiliario. Si conoces a un familiar, vecino o propietario en Tlaxiaco o la Mixteca que quiera vender su terreno, lote o rancho, compártenos el dato. Nosotros verificamos su documentación y al concretar la venta te pagamos tu comisión por referido.
          </p>

          <div className="space-y-3 text-sm text-[#123F49] font-medium">
            <div className="flex items-center gap-3">
              <span className="w-7 h-7 rounded-full bg-[#FF955C] text-[#172B33] font-extrabold flex items-center justify-center text-xs shrink-0">
                1
              </span>
              <span>Registra los datos básicos del terreno y del propietario.</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-7 h-7 rounded-full bg-[#FF955C] text-[#172B33] font-extrabold flex items-center justify-center text-xs shrink-0">
                2
              </span>
              <span>Validamos su expediente bajo nuestro Semáforo Legal y lo promovemos.</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-7 h-7 rounded-full bg-[#FF955C] text-[#172B33] font-extrabold flex items-center justify-center text-xs shrink-0">
                3
              </span>
              <span>Al cerrarse la operación, recibes tu comisión acordada.</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#77A5AD]/30 shadow-sm">
          <h3 className="text-lg font-extrabold text-[#123F49] mb-1">
            Registrar propiedad referida
          </h3>
          <p className="text-xs text-[#172B33]/70 mb-5">
            Tu registro queda guardado con fecha y hora a tu nombre en nuestro sistema.
          </p>

          {enviado ? (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-5 rounded-xl text-sm">
              <strong className="block text-base mb-1">¡Referido registrado con éxito!</strong>
              Nuestro equipo revisará los datos y se comunicará contigo por WhatsApp para dar seguimiento.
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

              <div>
                <label className="block text-xs font-bold text-[#123F49] mb-1">
                  Ubicación o comunidad del terreno/inmueble
                </label>
                <input
                  type="text"
                  required
                  value={ubicacionTerreno}
                  onChange={(e) => setUbicacionTerreno(e.target.value)}
                  placeholder="Ej. Barrio San Pedro, Tlaxiaco / Chalcatongo"
                  className="w-full border border-[#77A5AD]/40 rounded-xl px-3 py-2 text-sm outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#123F49] mb-1">
                  Nombre/teléfono del propietario y características aproximadas
                </label>
                <textarea
                  rows={3}
                  required
                  value={datosDueno}
                  onChange={(e) => setDatosDueno(e.target.value)}
                  placeholder="Ej. Lote de 300 m² con escritura, dueño Sr. Roberto..."
                  className="w-full border border-[#77A5AD]/40 rounded-xl px-3 py-2 text-sm outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={enviando}
                className="w-full bg-[#FF955C] hover:bg-[#e8824b] text-[#172B33] font-bold py-3 rounded-xl text-sm transition cursor-pointer shadow-sm"
              >
                {enviando ? "Registrando referido..." : "Enviar referido y asegurar mi comisión"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
