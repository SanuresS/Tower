import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "@fontsource/oswald/cyrillic-700.css";
import "@fontsource/oswald/latin-700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Вавилонская Башня",
  description:
    "Энциклопедия мира игры «Вавилонская Башня». История Агонии, этажи, существа, общества и экономика.",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
