import { Suspense } from "react";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "FootballHub - Dunia Sepak Bola",
  description: "Portal berita, informasi, dan klasemen sepak bola",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="flex min-h-screen flex-col bg-slate-100 text-slate-900 antialiased">
        <Suspense
          fallback={
            <nav className="border-b border-slate-800 bg-slate-950 text-white shadow-lg">
              <div className="mx-auto max-w-6xl px-6 py-4">
                <span className="text-xl font-extrabold text-green-400">
                  FootballHub
                </span>
              </div>
            </nav>
          }
        >
          <Navbar />
        </Suspense>

        <main className="flex-1">{children}</main>

        <Footer />
      </body>
    </html>
  );
}
