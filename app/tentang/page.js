import Link from "next/link";
import {
  ArrowRightIcon,
  FootballIcon,
  NewspaperIcon,
  TrophyIcon,
} from "@/components/Icons";

const fiturUnggulan = [
  {
    ikon: NewspaperIcon,
    judul: "Berita Terkurasi",
    deskripsi:
      "Artikel seputar liga top Eropa, kompetisi nasional, dan perkembangan Timnas tersaji ringkas dengan filter kategori.",
  },
  {
    ikon: TrophyIcon,
    judul: "Klasemen Interaktif",
    deskripsi:
      "Pantau peringkat klub di Premier League, La Liga, dan BRI Liga 1 lengkap dengan zona kompetisi dan form 5 laga.",
  },
  {
    ikon: FootballIcon,
    judul: "Papan Skor & Sorotan",
    deskripsi:
      "Lihat hasil pertandingan terbaru dan jadwal big match langsung dari halaman utama tanpa perlu berpindah tab.",
  },
];

export default function TentangPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-14">
      {/* Header */}
      <div className="mb-12 text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-1.5 text-xs font-bold tracking-wider text-green-700">
          <FootballIcon className="h-4 w-4" />
          TENTANG KAMI
        </span>

        <h1 className="mt-4 text-4xl font-extrabold text-slate-900 md:text-5xl">
          Mengenal FootballHub
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-gray-600 md:text-lg">
          FootballHub merupakan portal informasi sepak bola modern yang dibuat
          untuk membantu penggemar mengikuti berita, skor, dan klasemen liga
          secara cepat dan nyaman.
        </p>
      </div>

      {/* Siapa Kami */}
      <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="text-2xl font-extrabold text-slate-900">
          Siapa Kami?
        </h2>

        <p className="mt-3 leading-8 text-gray-600">
          FootballHub adalah website portal sepak bola yang menyajikan berbagai
          informasi penting seperti berita liga top dunia, perkembangan klub
          nasional, skor pertandingan, dan klasemen terkini. Website ini
          dirancang dengan tampilan yang bersih, responsif, dan mudah dipahami
          oleh setiap pengunjung.
        </p>
      </div>

      {/* Fitur Utama */}
      <div className="mb-8 grid gap-6 md:grid-cols-3">
        {fiturUnggulan.map((fitur) => {
          const Ikon = fitur.ikon;
          return (
            <div
              key={fitur.judul}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-green-300 hover:shadow-md"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-green-700">
                <Ikon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-lg font-bold text-slate-900">
                {fitur.judul}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                {fitur.deskripsi}
              </p>
            </div>
          );
        })}
      </div>

      {/* Visi & Misi */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl bg-slate-950 p-8 text-white shadow-md">
          <h2 className="text-2xl font-extrabold text-green-400">Visi</h2>
          <p className="mt-4 leading-7 text-gray-300">
            Menjadi portal informasi sepak bola yang mudah diakses, informatif,
            dan menyenangkan untuk diikuti oleh para penggemar sepak bola di
            mana saja.
          </p>
        </div>

        <div className="rounded-2xl bg-gradient-to-br from-green-600 to-emerald-700 p-8 text-white shadow-md">
          <h2 className="text-2xl font-extrabold">Misi</h2>
          <p className="mt-4 leading-7 text-green-50">
            Menyajikan berita sepak bola, papan skor, dan tabel klasemen dengan
            visual yang rapi, data yang mudah dibaca, serta navigasi yang cepat.
          </p>
        </div>
      </div>

      {/* CTA Penutup */}
      <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-7 text-center shadow-sm sm:flex-row sm:text-left">
        <div>
          <h3 className="text-lg font-bold text-slate-900">
            Siap mengikuti update terbaru hari ini?
          </h3>
          <p className="mt-1 text-sm text-gray-600">
            FootballHub — Satu Tempat untuk Semua Penggemar Sepak Bola.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/berita"
            className="inline-flex items-center gap-1.5 rounded-xl bg-green-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700"
          >
            Baca Berita
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
          <Link
            href="/klasemen"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-green-400 hover:text-green-700"
          >
            Cek Klasemen
          </Link>
        </div>
      </div>
    </div>
  );
}
