import Image from "next/image";
import { FootballIcon } from "@/components/Icons";

// Sampul visual bertema lapangan sepak bola untuk kartu dan detail berita
export default function NewsCover({
  kategori,
  inisialKlub = "FH",
  logoKlub,
  aksen = "from-green-600 via-emerald-700 to-slate-900",
  tinggi = "h-44",
}) {
  return (
    <div
      className={`relative ${tinggi} w-full overflow-hidden bg-gradient-to-br ${aksen} text-white select-none`}
    >
      {/* Pola garis lapangan sepak bola */}
      <svg
        viewBox="0 0 400 200"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full opacity-20"
        aria-hidden="true"
      >
        <rect
          x="16"
          y="16"
          width="368"
          height="168"
          rx="4"
          fill="none"
          stroke="white"
          strokeWidth="2"
        />
        <line x1="200" y1="16" x2="200" y2="184" stroke="white" strokeWidth="2" />
        <circle cx="200" cy="100" r="36" fill="none" stroke="white" strokeWidth="2" />
        <circle cx="200" cy="100" r="3" fill="white" />
        <rect x="16" y="56" width="44" height="88" fill="none" stroke="white" strokeWidth="2" />
        <rect x="340" y="56" width="44" height="88" fill="none" stroke="white" strokeWidth="2" />
      </svg>

      {/* Sorotan lampu stadion */}
      <div className="absolute -right-8 -top-8 h-36 w-36 rounded-full bg-white/15 blur-2xl" />
      <div className="absolute -bottom-10 left-8 h-28 w-28 rounded-full bg-emerald-400/20 blur-2xl" />

      <div className="relative z-10 flex h-full flex-col justify-between p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full border border-white/10 bg-slate-950/60 px-3 py-1 text-xs font-bold tracking-wide text-green-300 backdrop-blur-sm">
            {kategori}
          </span>
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm">
            <FootballIcon className="h-4 w-4 text-white" />
          </span>
        </div>

        <div className="flex items-end justify-between">
          {logoKlub ? (
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/95 p-1.5 shadow-md">
                <Image
                  src={logoKlub}
                  alt={`Logo ${inisialKlub}`}
                  width={36}
                  height={36}
                  className="h-full w-full object-contain"
                />
              </span>
              <span className="text-2xl font-black tracking-tighter text-white/35">
                {inisialKlub}
              </span>
            </div>
          ) : (
            <span className="text-3xl font-black tracking-tighter text-white/30">
              {inisialKlub}
            </span>
          )}
          <span className="text-[11px] font-semibold uppercase tracking-widest text-white/75">
            FootballHub Editorial
          </span>
        </div>
      </div>
    </div>
  );
}
