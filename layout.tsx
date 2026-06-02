import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Benjamín Del Sante | Marca personal",
  description:
    "Sitio personal de Benjamín Del Sante. Ideas, estrategia y proyectos con intención.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
