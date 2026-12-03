"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import NewsCover from "@/components/NewsCover";
import {
  ArrowRightIcon,
  CalendarIcon,
  ClockIcon,
  SearchIcon,
} from "@/components/Icons";

export default function BeritaClient({ beritaList }) {
  const [kategoriAktif, setKategoriAktif] = useState("Semua");
  const [kataKunci, setKataKunci] = useState("");

  const daftarKategori = useMemo(() => {
    const unik = Array.from(new Set(beritaList.map((item) => item.kategori)));
    return ["Semua", ...unik];
  }, [beritaList]);

  const hasilFilter = useMemo(() => {
    const query = kataKunci.trim().toLowerCase();
    return beritaList.filter((item) => {
      const cocokKategori =
        kategoriAktif === "Semua" || item.kategori === kategoriAktif;
      const cocokCari =
        !query ||
        item.judul.toLowerCase().includes(query) ||
        item.deskripsi.toLowerCase().includes(query) ||
        item.kategori.toLowerCase().includes(query);
      return cocokKategori && cocokCari;
    });
  }, [beritaList, kategoriAktif, kataKunci]);

  const tampilkanHeadline =
    kategoriAktif === "Semua" && kataKunci.trim() === "" && hasilFilter.length > 0;
  const beritaHeadline = tampilkanHeadline ? hasilFilter[0] : null;
  const beritaGrid = tampilkanHeadline ? hasilFilter.slice(1) : hasilFilter;

  return (
    <div>
      {/* Filter Kategori & Kolom Pencarian */}
      <div className="mb-10 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {daftarKategori.map((kategori) => {
            const aktif = kategoriAktif === kategori;
            return (
              <button
                key={kategori}
                type="button"
                onClick={() => setKategoriAktif(kategori)}
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                  aktif
                    ? "bg-green-600 text-white shadow-sm"
                    : "bg-slate-100 text-slate-600 hover:bg-green-50 hover:text-green-700"
                }`}
              >
                {kategori}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="search"
            value={kataKunci}
            onChange={(e) => setKataKunci(e.target.value)}
            placeholder="Cari judul atau liga..."
            aria-label="Cari berita sepak bola"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-800 transition placeholder:text-gray-400 focus:border-green-500 focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* Headline Utama */}
      {beritaHeadline && (
        <article className="group mb-10 grid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md transition hover:shadow-xl md:grid-cols-12">
          <div className="md:col-span-5">
            <NewsCover
              kategori={beritaHeadline.kategori}
              inisialKlub={beritaHeadline.inisialKlub}
              logoKlub={beritaHeadline.logoKlub}
              aksen={beritaHeadline.aksen}
              tinggi="h-56 md:h-full min-h-[220px]"
            />
          </div>

          <div className="flex flex-col justify-center p-7 md:col-span-7 md:p-9">
            <span className="w-fit rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">
              BERITA UTAMA
            </span>

            <h2 className="mt-4 text-2xl font-extrabold leading-snug text-slate-900 transition group-hover:text-green-600 md:text-3xl">
              <Link href={`/berita/${beritaHeadline.id}`}>
                {beritaHeadline.judul}
              </Link>
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-gray-600 md:text-base">
              {beritaHeadline.deskripsi}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
              <div className="flex items-center gap-4 text-xs text-gray-500">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarIcon className="h-3.5 w-3.5 text-gray-400" />
                  {beritaHeadline.tanggal}
                </span>
                <span className="inline-flex items-center gap-1">
                  <ClockIcon className="h-3.5 w-3.5 text-gray-400" />
                  {beritaHeadline.waktuBaca}
                </span>
              </div>

              <Link
                href={`/berita/${beritaHeadline.id}`}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-green-600 hover:underline"
              >
                Baca Selengkapnya
                <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </article>
      )}

      {/* Kondisi Kosong */}
      {hasilFilter.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
          <p className="text-lg font-bold text-slate-800">
            Berita tidak ditemukan
          </p>
          <p className="mt-2 text-sm text-gray-500">
            Coba gunakan kata kunci lain atau pilih kategori &ldquo;Semua&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setKategoriAktif("Semua");
              setKataKunci("");
            }}
            className="mt-5 rounded-xl bg-green-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700"
          >
            Reset Filter
          </button>
        </div>
      ) : (
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {beritaGrid.map((berita) => (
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
                <h2 className="text-xl font-bold leading-snug text-slate-900 transition group-hover:text-green-600">
                  <Link href={`/berita/${berita.id}`}>{berita.judul}</Link>
                </h2>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-600">
                  {berita.deskripsi}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {berita.tag.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="inline-flex items-center gap-1.5 text-xs text-gray-400">
                    <CalendarIcon className="h-3.5 w-3.5" />
                    {berita.tanggal}
                  </span>

                  <Link
                    href={`/berita/${berita.id}`}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-green-600 hover:underline"
                  >
                    Baca
                    <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
