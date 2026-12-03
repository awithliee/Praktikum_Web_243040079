import Link from "next/link";
import ClubBadge from "@/components/ClubBadge";
import NewsCover from "@/components/NewsCover";
import {
  ArrowRightIcon,
  CalendarIcon,
  ClockIcon,
  TrophyIcon,
} from "@/components/Icons";
import {
  daftarBerita,
  jadwalPertandingan,
  klasemenLiga,
} from "@/lib/footballData";

export default function Home() {
  const beritaTerbaru = daftarBerita.slice(0, 3);
  const lagaSorotan = jadwalPertandingan[0];
  const top3Premier = klasemenLiga["premier-league"].tim.slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-950 px-6 py-20 text-white md:py-24">
        {/* Efek sorotan lampu stadion */}
        <div
          className="pointer-events-none absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-green-500/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-green-500/30 bg-green-500/10 px-4 py-1.5 text-xs font-bold tracking-wider text-green-400">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
              PORTAL SEPAK BOLA • MUSIM 2026/2027
            </span>

            <h1 className="mt-6 text-4xl font-extrabold leading-tight md:text-6xl">
              Semua Informasi Sepak Bola Ada di{" "}
              <span className="text-green-400">FootballHub</span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-300">
              Temukan berita terbaru, skor pertandingan terkini, informasi klub,
              dan klasemen liga favoritmu dalam satu tampilan yang cepat dan
              informatif.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/berita"
                className="inline-flex items-center gap-2 rounded-xl bg-green-500 px-7 py-3.5 font-semibold text-white shadow-lg shadow-green-500/25 transition hover:bg-green-600"
              >
                Jelajahi Berita
                <ArrowRightIcon className="h-4 w-4" />
              </Link>

              <Link
                href="/klasemen"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-6 py-3.5 font-semibold text-gray-200 transition hover:border-green-500/50 hover:text-white"
              >
                <TrophyIcon className="h-4 w-4 text-green-400" />
                Pantau Klasemen
              </Link>
            </div>

            <div className="mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-slate-800/80 pt-6">
              <div>
                <p className="text-2xl font-extrabold text-white">3+</p>
                <p className="text-xs text-gray-400">Liga Utama</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-green-400">6+</p>
                <p className="text-xs text-gray-400">Berita Pilihan</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-white">Live</p>
                <p className="text-xs text-gray-400">Skor & Form Tim</p>
              </div>
            </div>
          </div>

          {/* Kartu Sorotan Laga di Sisi Kanan */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/85 p-6 shadow-2xl backdrop-blur-sm">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-green-400">
                    Sorotan Laga Pilihan
                  </p>
                  <p className="mt-0.5 text-sm text-gray-400">
                    {lagaSorotan.liga}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-red-500/15 px-3 py-1 text-xs font-bold text-red-400 ring-1 ring-red-500/30">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-400" />
                  {lagaSorotan.status} • {lagaSorotan.waktu}
                </span>
              </div>

              <div className="my-7 grid grid-cols-3 items-center gap-4 text-center">
                <div className="flex flex-col items-center gap-2.5">
                  <ClubBadge
                    logo={lagaSorotan.home.logo}
                    nama={lagaSorotan.home.nama}
                    singkatan={lagaSorotan.home.singkatan}
                    warna={lagaSorotan.home.warna}
                    size="lg"
                  />
                  <span className="text-sm font-bold text-white">
                    {lagaSorotan.home.nama}
                  </span>
                </div>

                <div>
                  <div className="tabular-nums text-4xl font-black tracking-tight text-white">
                    {lagaSorotan.home.skor}{" "}
                    <span className="text-gray-600">:</span>{" "}
                    {lagaSorotan.away.skor}
                  </div>
                  <p className="mt-1 text-xs text-gray-400">Etihad Stadium</p>
                </div>

                <div className="flex flex-col items-center gap-2.5">
                  <ClubBadge
                    logo={lagaSorotan.away.logo}
                    nama={lagaSorotan.away.nama}
                    singkatan={lagaSorotan.away.singkatan}
                    warna={lagaSorotan.away.warna}
                    size="lg"
                  />
                  <span className="text-sm font-bold text-white">
                    {lagaSorotan.away.nama}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between rounded-xl bg-slate-950/80 px-4 py-3 text-xs text-gray-300">
                <span>Persaingan Puncak Klasemen</span>
                <Link
                  href="/klasemen"
                  className="font-bold text-green-400 hover:underline"
                >
                  Cek Klasemen →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Strip Skor & Jadwal Pertandingan */}
      <section className="border-b border-slate-200 bg-white/90 px-6 py-6 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-700">
              Papan Skor & Jadwal Hari Ini
            </h2>
            <Link
              href="/klasemen"
              className="text-xs font-semibold text-green-600 hover:underline"
            >
              Lihat Klasemen Liga →
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {jadwalPertandingan.map((laga) => (
              <div
                key={laga.id}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-green-300 hover:shadow-md"
              >
                <div className="mb-3 flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-500">
                    {laga.liga}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-bold ${
                      laga.status === "LIVE"
                        ? "bg-red-100 text-red-700"
                        : laga.status === "FT"
                        ? "bg-slate-100 text-slate-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {laga.status === "LIVE"
                      ? `LIVE ${laga.waktu}`
                      : laga.waktu}
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 font-semibold text-slate-800">
                      <ClubBadge
                        logo={laga.home.logo}
                        nama={laga.home.nama}
                        singkatan={laga.home.singkatan}
                        warna={laga.home.warna}
                        size="sm"
                      />
                      <span>{laga.home.nama}</span>
                    </div>
                    <span className="tabular-nums font-extrabold text-slate-900">
                      {laga.home.skor ?? "-"}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 font-semibold text-slate-800">
                      <ClubBadge
                        logo={laga.away.logo}
                        nama={laga.away.nama}
                        singkatan={laga.away.singkatan}
                        warna={laga.away.warna}
                        size="sm"
                      />
                      <span>{laga.away.nama}</span>
                    </div>
                    <span className="tabular-nums font-extrabold text-slate-900">
                      {laga.away.skor ?? "-"}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Berita Terbaru */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold tracking-wider text-green-600">
              UPDATE TERBARU
            </p>
            <h2 className="mt-1 text-3xl font-extrabold text-slate-900">
              Berita Sepak Bola
            </h2>
          </div>

          <Link
            href="/berita"
            className="inline-flex items-center gap-1.5 font-semibold text-green-600 hover:underline"
          >
            Lihat Semua Berita
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-7 md:grid-cols-3">
          {beritaTerbaru.map((berita) => (
            <article
              key={berita.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-xl"
            >
              <NewsCover
                kategori={berita.kategori}
                inisialKlub={berita.inisialKlub}
                logoKlub={berita.logoKlub}
                aksen={berita.aksen}
              />

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-bold leading-snug text-slate-900 transition group-hover:text-green-600">
                  <Link href={`/berita/${berita.id}`}>{berita.judul}</Link>
                </h3>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-600">
                  {berita.deskripsi}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-gray-500">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarIcon className="h-3.5 w-3.5 text-gray-400" />
                    {berita.tanggal}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <ClockIcon className="h-3.5 w-3.5 text-gray-400" />
                    {berita.waktuBaca}
                  </span>
                </div>

                <Link
                  href={`/berita/${berita.id}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-green-600 hover:underline"
                >
                  Baca Selengkapnya
                  <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Banner Klasemen + Pratinjau Top 3 */}
      <section className="bg-gradient-to-r from-green-600 via-emerald-600 to-green-700 px-6 py-16 text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold tracking-wider">
              <TrophyIcon className="h-3.5 w-3.5" />
              KLASEMEN LIGA
            </span>
            <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
              Pantau Posisi Klub Favoritmu Setiap Pekan
            </h2>
            <p className="mt-3 max-w-xl text-green-50">
              Cek peringkat Premier League, La Liga, hingga BRI Liga 1 lengkap
              dengan selisih gol dan catatan 5 pertandingan terakhir.
            </p>

            <Link
              href="/klasemen"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-bold text-green-700 shadow-lg transition hover:bg-green-50"
            >
              Buka Tabel Klasemen Lengkap
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/20 bg-slate-950/35 p-5 backdrop-blur-md">
              <div className="mb-3 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-green-200">
                <span>Top 3 Premier League</span>
                <span>Poin</span>
              </div>

              <div className="space-y-2.5">
                {top3Premier.map((tim) => (
                  <div
                    key={tim.posisi}
                    className="flex items-center justify-between rounded-xl bg-white/10 px-3.5 py-2.5 text-sm"
                  >
                    <div className="flex items-center gap-3">
                      <span className="tabular-nums w-4 font-extrabold text-green-300">
                        {tim.posisi}
                      </span>
                      <ClubBadge
                        logo={tim.logo}
                        nama={tim.klub}
                        singkatan={tim.singkatan}
                        warna={tim.warna}
                        size="sm"
                      />
                      <span className="font-semibold text-white">
                        {tim.klub}
                      </span>
                    </div>
                    <span className="tabular-nums rounded-lg bg-white/15 px-2.5 py-0.5 font-extrabold text-white">
                      {tim.poin}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
