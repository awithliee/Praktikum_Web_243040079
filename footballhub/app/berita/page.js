import BeritaClient from "@/components/BeritaClient";
import { NewspaperIcon } from "@/components/Icons";
import { daftarBerita } from "@/lib/footballData";

export default function BeritaPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span className="inline-flex items-center gap-2 text-sm font-bold tracking-wider text-green-600">
            <NewspaperIcon className="h-4 w-4" />
            FOOTBALLHUB NEWS
          </span>
          <h1 className="mt-2 text-4xl font-extrabold text-slate-900">
            Berita Sepak Bola
          </h1>
          <p className="mt-2 max-w-2xl text-gray-600">
            Ikuti perkembangan terbaru dunia sepak bola nasional dan
            internasional, lengkap dengan sorotan taktik dan kompetisi.
          </p>
        </div>

        <p className="text-sm font-semibold text-slate-500">
          Total {daftarBerita.length} artikel tersedia
        </p>
      </div>

      <BeritaClient beritaList={daftarBerita} />
    </div>
  );
}
