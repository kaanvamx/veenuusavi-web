import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Veeñuusavi Bienes Raíces y Servicios | Tlaxiaco y la Mixteca",
  description:
    "Plataforma regional de bienes raíces con certeza documental, comercio local y servicios profesionales en Tlaxiaco, Oaxaca.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="bg-[#F8F2E8] text-[#172B33] antialiased">{children}</body>
    </html>
  );
}
