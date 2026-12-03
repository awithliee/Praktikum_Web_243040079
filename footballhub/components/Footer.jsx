import Link from "next/link";
import { FootballIcon } from "@/components/Icons";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-gray-400">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-3">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 text-xl font-extrabold tracking-tight"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-green-500/15 text-green-400 ring-1 ring-green-400/30">
              <FootballIcon className="h-4 w-4" />
            </span>
            <span>
              <span className="text-white">Football</span>
              <span className="text-green-400">Hub</span>
            </span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-gray-400">
            Portal informasi sepak bola modern yang menyajikan berita pilihan,
            ringkasan skor pertandingan, dan klasemen liga favoritmu dalam satu
            tempat.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">
            Navigasi Cepat
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link href="/" className="transition hover:text-green-400">
                Beranda
              </Link>
            </li>
            <li>
              <Link href="/berita" className="transition hover:text-green-400">
                Berita Sepak Bola
              </Link>
            </li>
            <li>
              <Link href="/klasemen" className="transition hover:text-green-400">
                Klasemen Liga
              </Link>
            </li>
            <li>
              <Link href="/tentang" className="transition hover:text-green-400">
                Tentang FootballHub
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">
            Kompetisi Sorotan
          </h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {[
              "Premier League",
              "La Liga",
              "BRI Liga 1",
              "Serie A",
              "Liga Champions",
              "Timnas Indonesia",
            ].map((liga) => (
              <Link
                key={liga}
                href="/klasemen"
                className="rounded-full border border-slate-800 bg-slate-900 px-3 py-1 text-xs font-medium text-gray-300 transition hover:border-green-500/40 hover:text-green-400"
              >
                {liga}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-slate-900 px-6 py-5 text-center text-xs text-gray-500">
        © 2026 FootballHub. Semua informasi sepak bola dalam satu tempat.
      </div>
    </footer>
  );
}
