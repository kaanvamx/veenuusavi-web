"use client";
import React, { useEffect } from "react";

export default function RedesFlotantes() {
  useEffect(() => {
    const repararEnlaces = () => {
      document.querySelectorAll("a[href*='wa.me']").forEach((a) => {
        const href = a.getAttribute("href") || "";
        if (href.includes("wa.me521")) {
          a.setAttribute("href", href.replace("wa.me521", "wa.me/521"));
        } else if (href === "https://wa.me." || href === "https://wa.me") {
          a.setAttribute("href", "https://wa.me");
        }
      });
    };
    repararEnlaces();
    const timer = setInterval(repararEnlaces, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 print:hidden">
      <a
        href="https://www.facebook.com/SAVIinmueblestlaxiaco"
        target="_blank"
        rel="noreferrer"
        title="Facebook Veeñuusavi"
        className="w-11 h-11 rounded-full bg-[#1877F2] text-white flex items-center justify-center shadow-lg hover:scale-110 transition font-extrabold text-sm"
      >
        f
      </a>
      <a
        href="https://www.instagram.com/savinmuebles?gwpx=bGxjczNreHV3cDhq"
        target="_blank"
        rel="noreferrer"
        title="Instagram Veeñuusavi"
        className="w-11 h-11 rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white flex items-center justify-center shadow-lg hover:scale-110 transition font-bold text-xs"
      >
        IG
      </a>
      <a
        href="https://www.tiktok.com/@inmuebles_tlaxiaco?_r=1&_t=ZS-9C2k8MZ12RD"
        target="_blank"
        rel="noreferrer"
        title="TikTok Veeñuusavi"
        className="w-11 h-11 rounded-full bg-[#111111] text-white border border-white/20 flex items-center justify-center shadow-lg hover:scale-110 transition font-bold text-xs"
      >
        TT
      </a>
      <a
        href="https://wa.me/5219531285659"
        target="_blank"
        rel="noreferrer"
        title="WhatsApp Directo: 953 128 5659"
        className="w-12 h-12 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-xl hover:scale-110 transition font-extrabold text-xs"
      >
        WA
      </a>
    </div>
  );
}
