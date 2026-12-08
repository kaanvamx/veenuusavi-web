"use client";
import React, { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function ModalContacto({
  ficha,
  onClose,
}: {
  ficha: any;
  onClose: () => void;
}) {
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [isMigrant, setIsMigrant] = useState(false);
  const [notes, setNotes] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [enviado, setEnviado] = useState(false);

  if (!ficha) return null;

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    setEnviando(true);
    const { error } = await supabase.from("leads").insert([
      {
        user_id: ficha.user_id,
        listing_id: ficha.id,
        client_name: clientName,
        client_phone: clientPhone,
        is_migrant: isMigrant,
        stage: "contacto",
        notes: notes,
      },
    ]);
    setEnviando(false);
    if (!error) setEnviado(true);
  }

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <div className="bg-white max-w-md w-full rounded-2xl p-6 shadow-xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-sm font-bold text-[#172B33]/60 cursor-pointer"
        >
          ✕ Cerrar
        </button>
        <span className="text-[11px] font-bold uppercase text-[#FF955C]">
          Solicitud de Información
        </span>
        <h3 className="text-lg font-extrabold text-[#123F49] mt-0.5 mb-3">
          {ficha.title}
        </h3>

        {enviado ? (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-xl text-sm">
            <strong className="block mb-1">¡Datos enviados con éxito!</strong>
            Tu solicitud quedó registrada y el asesor te contactará pronto.
          </div>
        ) : (
          <form onSubmit={enviar} className="space-y-3">
            <input
              type="text"
              required
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              placeholder="Tu nombre completo"
              className="w-full border border-[#77A5AD]/40 rounded-xl px-3 py-2 text-sm outline-none"
            />
            <input
              type="tel"
              required
              value={clientPhone}
              onChange={(e) => setClientPhone(e.target.value)}
              placeholder="Tu WhatsApp o Teléfono (10 dígitos)"
              className="w-full border border-[#77A5AD]/40 rounded-xl px-3 py-2 text-sm outline-none"
            />
            <label className="flex items-center gap-2 text-xs font-semibold text-[#123F49] cursor-pointer">
              <input
                type="checkbox"
                checked={isMigrant}
                onChange={(e) => setIsMigrant(e.target.checked)}
              />
              Vivo en EE. UU. o CDMX (atención a distancia)
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Mensaje o consulta (opcional)"
              className="w-full border border-[#77A5AD]/40 rounded-xl px-3 py-2 text-sm outline-none"
            />
            <button
              type="submit"
              disabled={enviando}
              className="w-full bg-[#FF955C] hover:bg-[#e8824b] text-[#172B33] font-bold py-2.5 rounded-xl text-sm cursor-pointer"
            >
              {enviando ? "Enviando..." : "Enviar mis datos al asesor"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
