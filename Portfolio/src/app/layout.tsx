import type { Metadata } from "next";
import {Inter, Geist } from "next/font/google";
import "./globals.css";
import Header from "./componentes/Header";
import Footer from "./componentes/Footer";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Portifólio",
  description: "Meu portifólio pessoal",
};
   
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)} >
      <body
      className={inter.className}>
        <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          {children}
          </main>
         <Footer />
        </div>
      
    </body>
    </html>
  );
}
