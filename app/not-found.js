import Link from "next/link";
import { ArrowLeftIcon, FootballIcon } from "@/components/Icons";

export default function NotFound() {
  return (
    <div className="flex min-h-[75vh] flex-col items-center justify-center px-6 text-center">
      <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100 text-green-600">
        <FootballIcon className="h-9 w-9" />
      </div>

      <h1 className="mt-6 text-7xl font-black tracking-tight text-green-600 md:text-8xl">
        404
      </h1>

      <h2 className="mt-4 text-2xl font-extrabold text-slate-900 md:text-3xl">
        Bola Keluar Lapangan!
      </h2>

      <p className="mt-3 max-w-md text-gray-600">
        Maaf, halaman yang kamu cari tidak tersedia atau mungkin sudah
        dipindahkan.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700"
        >
          <ArrowLeftIcon className="h-4 w-4" />
          Kembali ke Beranda
        </Link>

        <Link
          href="/berita"
          className="rounded-xl border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 transition hover:border-green-500 hover:text-green-700"
        >
          Lihat Berita
        </Link>
      </div>
    </div>
  );
}
