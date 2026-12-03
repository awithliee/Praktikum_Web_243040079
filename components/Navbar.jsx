"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CloseIcon, FootballIcon, MenuIcon } from "@/components/Icons";

const menu = [
  { nama: "Beranda", link: "/" },
  { nama: "Berita", link: "/berita" },
  { nama: "Klasemen", link: "/klasemen" },
  { nama: "Tentang", link: "/tentang" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuTerbuka, setMenuTerbuka] = useState(false);

  const isAktif = (link) =>
    pathname === link || (link !== "/" && pathname.startsWith(link));

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/95 text-white shadow-lg backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-xl font-extrabold tracking-tight"
          onClick={() => setMenuTerbuka(false)}
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-green-500/15 text-green-400 ring-1 ring-green-400/30">
            <FootballIcon className="h-5 w-5" />
          </span>
          <span>
            <span className="text-white">Football</span>
            <span className="text-green-400">Hub</span>
          </span>
        </Link>

        {/* Menu desktop */}
        <div className="hidden items-center gap-2 md:flex">
          {menu.map((item) => {
            const aktif = isAktif(item.link);
            return (
              <Link
                key={item.link}
                href={item.link}
                className={`rounded-lg px-4 py-2 text-sm font-semibold transition-all ${
                  aktif
                    ? "bg-green-500/15 text-green-400 ring-1 ring-green-500/30"
                    : "text-gray-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                {item.nama}
              </Link>
            );
          })}
        </div>

        {/* Tombol menu mobile */}
        <button
          type="button"
          onClick={() => setMenuTerbuka((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-gray-300 hover:bg-white/10 hover:text-white md:hidden"
          aria-expanded={menuTerbuka}
          aria-label={menuTerbuka ? "Tutup menu navigasi" : "Buka menu navigasi"}
        >
          {menuTerbuka ? (
            <CloseIcon className="h-6 w-6" />
          ) : (
            <MenuIcon className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Dropdown menu mobile */}
      {menuTerbuka && (
        <div className="border-t border-slate-800 bg-slate-950 px-6 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {menu.map((item) => {
              const aktif = isAktif(item.link);
              return (
                <Link
                  key={item.link}
                  href={item.link}
                  onClick={() => setMenuTerbuka(false)}
                  className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
                    aktif
                      ? "bg-green-500/15 text-green-400 ring-1 ring-green-500/30"
                      : "text-gray-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {item.nama}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
}
