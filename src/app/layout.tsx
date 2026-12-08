import type { Metadata } from "next";
import "./globals.css";
import RedesFlotantes from "@/components/RedesFlotantes";

export const metadata: Metadata = {
  title: "Veeñuusavi Bienes Raíces y Servicios | Tlaxiaco, Oaxaca",
  description:
    "Plataforma regional de bienes raíces con certeza documental, comercio local y servicios profesionales en Tlaxiaco, Oaxaca.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>
        {children}
        <RedesFlotantes />
      </body>
    </html>
  );
}
