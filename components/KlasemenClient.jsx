"use client";

import { useMemo, useState } from "react";
import ClubBadge from "@/components/ClubBadge";
import { SearchIcon, TrophyIcon } from "@/components/Icons";

const daftarTabLiga = [
  { id: "premier-league", label: "Premier League" },
  { id: "la-liga", label: "La Liga" },
  { id: "liga-1", label: "BRI Liga 1" },
];

const warnaForm = {
  M: "bg-green-500 text-white",
  S: "bg-slate-400 text-white",
  K: "bg-red-500 text-white",
};

export default function KlasemenClient({ klasemenData }) {
  const [ligaAktif, setLigaAktif] = useState("premier-league");
  const [cariKlub, setCariKlub] = useState("");

  const liga = klasemenData[ligaAktif];

  const timTersaring = useMemo(() => {
    const query = cariKlub.trim().toLowerCase();
    if (!query) return liga.tim;
    return liga.tim.filter((tim) => tim.klub.toLowerCase().includes(query));
  }, [liga.tim, cariKlub]);

  const pemuncak = liga.tim[0];

  return (
    <div>
      {/* Header Liga & Pemuncak */}
      <div className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <span className="inline-flex items-center gap-2 text-sm font-bold tracking-wider text-green-600">
            <TrophyIcon className="h-4 w-4" />
            {liga.kode}
          </span>
          <h1 className="mt-2 text-4xl font-extrabold text-slate-900">
            {liga.judul}
          </h1>
          <p className="mt-2 text-gray-600">{liga.subjudul}</p>
        </div>

        {/* Kartu Mini Pemuncak Klasemen */}
        <div className="flex items-center gap-4 rounded-2xl border border-green-200 bg-white px-5 py-3.5 shadow-sm">
          <ClubBadge
            logo={pemuncak.logo}
            nama={pemuncak.klub}
            singkatan={pemuncak.singkatan}
            warna={pemuncak.warna}
            size="lg"
          />
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-green-600">
              Pemuncak Klasemen
            </p>
            <p className="text-base font-extrabold text-slate-900">
              {pemuncak.klub}
            </p>
            <p className="text-xs text-gray-500">
              {pemuncak.poin} poin • {pemuncak.menang} kemenangan
            </p>
          </div>
        </div>
      </div>

      {/* Tab Liga & Pencarian Klub */}
      <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {daftarTabLiga.map((tab) => {
            const aktif = ligaAktif === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setLigaAktif(tab.id);
                  setCariKlub("");
                }}
                className={`rounded-xl px-4 py-2 text-sm font-bold transition ${
                  aktif
                    ? "bg-slate-950 text-green-400 shadow-sm"
                    : "bg-slate-100 text-slate-600 hover:bg-green-50 hover:text-green-700"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="search"
            value={cariKlub}
            onChange={(e) => setCariKlub(e.target.value)}
            placeholder="Cari nama klub..."
            aria-label="Cari nama klub di klasemen"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-10 pr-4 text-sm text-slate-800 transition placeholder:text-gray-400 focus:border-green-500 focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* Tabel Klasemen */}
      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-md">
        <table className="w-full min-w-[720px] text-left">
          <thead className="bg-slate-950 text-xs uppercase tracking-wider text-gray-300">
            <tr>
              <th className="p-4">Pos</th>
              <th className="p-4">Klub</th>
              <th className="p-4 text-center">Main</th>
              <th className="p-4 text-center">M</th>
              <th className="p-4 text-center">S</th>
              <th className="p-4 text-center">K</th>
              <th className="p-4 text-center">Gol</th>
              <th className="p-4 text-center">SG</th>
              <th className="p-4 text-center">Poin</th>
              <th className="p-4 text-center">5 Laga Terakhir</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 text-sm">
            {timTersaring.length === 0 ? (
              <tr>
                <td colSpan={10} className="p-8 text-center text-gray-500">
                  Klub &ldquo;{cariKlub}&rdquo; tidak ditemukan di liga ini.
                </td>
              </tr>
            ) : (
              timTersaring.map((tim) => {
                const selisihGol = tim.gm - tim.gk;
                const borderZona =
                  tim.zona === "ucl"
                    ? "border-l-4 border-l-emerald-500"
                    : "border-l-4 border-l-amber-500";

                return (
                  <tr
                    key={tim.klub}
                    className={`${borderZona} transition hover:bg-green-50/70`}
                  >
                    <td className="tabular-nums p-4 font-extrabold text-slate-800">
                      {tim.posisi}
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <ClubBadge
                          logo={tim.logo}
                          nama={tim.klub}
                          singkatan={tim.singkatan}
                          warna={tim.warna}
                          size="sm"
                        />
                        <span className="font-bold text-slate-900">
                          {tim.klub}
                        </span>
                      </div>
                    </td>
                    <td className="tabular-nums p-4 text-center text-slate-600">
                      {tim.main}
                    </td>
                    <td className="tabular-nums p-4 text-center font-medium text-slate-700">
                      {tim.menang}
                    </td>
                    <td className="tabular-nums p-4 text-center text-slate-600">
                      {tim.seri}
                    </td>
                    <td className="tabular-nums p-4 text-center text-slate-600">
                      {tim.kalah}
                    </td>
                    <td className="tabular-nums p-4 text-center text-slate-500">
                      {tim.gm}:{tim.gk}
                    </td>
                    <td
                      className={`tabular-nums p-4 text-center font-semibold ${
                        selisihGol > 0
                          ? "text-emerald-600"
                          : selisihGol < 0
                          ? "text-red-600"
                          : "text-slate-500"
                      }`}
                    >
                      {selisihGol > 0 ? `+${selisihGol}` : selisihGol}
                    </td>
                    <td className="p-4 text-center">
                      <span className="tabular-nums inline-flex min-w-[2.25rem] justify-center rounded-lg bg-green-100 px-2.5 py-1 font-extrabold text-green-700">
                        {tim.poin}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center justify-center gap-1">
                        {tim.form.map((hasil, idx) => (
                          <span
                            key={idx}
                            title={
                              hasil === "M"
                                ? "Menang"
                                : hasil === "S"
                                ? "Seri"
                                : "Kalah"
                            }
                            className={`inline-flex h-6 w-6 items-center justify-center rounded-md text-[11px] font-bold ${
                              warnaForm[hasil]
                            }`}
                          >
                            {hasil}
                          </span>
                        ))}
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Legenda Zona & Keterangan */}
      <div className="mt-5 flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white px-5 py-4 text-xs text-gray-600 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-5">
          <span className="inline-flex items-center gap-2 font-medium">
            <span className="h-3 w-3 rounded-sm bg-emerald-500" />
            Zona Liga Champions / AFC (Peringkat 1–4)
          </span>
          <span className="inline-flex items-center gap-2 font-medium">
            <span className="h-3 w-3 rounded-sm bg-amber-500" />
            Zona Liga Europa / Kompetisi Regional (Peringkat 5–6)
          </span>
        </div>

        <p className="text-gray-500">
          M = Menang, S = Seri, K = Kalah, SG = Selisih Gol (data contoh
          praktikum).
        </p>
      </div>
    </div>
  );
}
