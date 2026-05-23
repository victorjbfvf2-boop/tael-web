import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tael Servicios Integrales | Limpieza, jardinería y pintura",
  description:
    "Servicios integrales de limpieza, jardinería y pintura a domicilio en Concepción, Talcahuano, Hualpén y Chiguayante.",
  openGraph: {
    title: "Tael Servicios Integrales",
    description:
      "Cuidamos tu hogar como si fuera el nuestro. Cotiza limpieza, jardinería y pintura por WhatsApp.",
    siteName: "Tael Servicios Integrales",
    locale: "es_CL",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-CL">
      <body>{children}</body>
    </html>
  );
}
