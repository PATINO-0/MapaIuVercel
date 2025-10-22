// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Running Tracker UI",
  description: "Next.js + Tailwind v4 + OSM demo",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-dvh bg-radial-yellow antialiased">{children}</body>
    </html>
  );
}
