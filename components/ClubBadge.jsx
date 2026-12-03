import Image from "next/image";

const ukuranMap = {
  sm: { box: "h-7 w-7 p-0.5", px: 24, text: "text-[10px]" },
  md: { box: "h-9 w-9 p-1", px: 30, text: "text-[11px]" },
  lg: { box: "h-12 w-12 p-1.5", px: 40, text: "text-xs" },
};

// Menampilkan logo klub asli dengan fallback inisial jika logo belum tersedia
export default function ClubBadge({
  logo,
  nama,
  singkatan,
  warna = "#16a34a",
  size = "md",
}) {
  const ukuran = ukuranMap[size] || ukuranMap.md;

  if (logo) {
    return (
      <span
        className={`${ukuran.box} inline-flex shrink-0 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-slate-200/90`}
      >
        <Image
          src={logo}
          alt={nama ? `Logo ${nama}` : `Logo ${singkatan}`}
          width={ukuran.px}
          height={ukuran.px}
          className="h-full w-full object-contain"
        />
      </span>
    );
  }

  return (
    <span
      className={`${ukuran.box} ${ukuran.text} inline-flex shrink-0 items-center justify-center rounded-full font-extrabold tracking-tight text-white shadow-sm ring-2 ring-white/80`}
      style={{ backgroundColor: warna }}
      aria-hidden="true"
    >
      {singkatan}
    </span>
  );
}
