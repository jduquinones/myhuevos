// app/layout.tsx

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "My Huevos 4.0: Afeitadora anti corte para Zonas Sensibles",
  description: "La máquina afeitadora 100% segura, resistente al agua, con tecnología anti corte y 7,000 RPM. Compra la tuya hoy con garantía total.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body suppressHydrationWarning className="font-sans bg-gray-50 text-gray-800">
        {children}
      </body>
    </html>
  );
}