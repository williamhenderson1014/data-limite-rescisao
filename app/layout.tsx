import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Cabecalho from "@/components/Cabecalho";
import Rodape from "@/components/Rodape";

const poppins = localFont({
  src: [
    { path: "./fonts/Poppins-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Poppins-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/Poppins-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--fonte",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vigília, guardião operacional",
  description:
    "Acompanhamentos com terceiros, contratos com data limite de rescisão calculada e patrimônio com custódia rastreada, para PMEs que não podem esquecer prazos.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={poppins.variable}>
      <body>
        <Cabecalho />
        <main>{children}</main>
        <Rodape />
      </body>
    </html>
  );
}
