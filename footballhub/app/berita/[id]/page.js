import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import NewsCover from "@/components/NewsCover";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CalendarIcon,
  ClockIcon,
  UserIcon,
} from "@/components/Icons";
import { daftarBerita } from "@/lib/footballData";

export async function generateStaticParams() {
  return daftarBerita.map((item) => ({ id: item.id }));
}

async function DetailKonten({ params }) {
  const { id } = await params;
  const berita = daftarBerita.find((item) => item.id === id);

  if (!berita) {
    notFound();
  }

  const beritaTerkait = daftarBerita
    .filter((item) => item.id !== berita.id)
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <Link
        href="/berita"
        className="inline-flex items-center gap-2 text-sm font-semibold text-green-600 hover:underline"
      >
        <ArrowLeftIcon className="h-4 w-4" />
        Kembali ke Daftar Berita
      </Link>

      <article className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md">
        <NewsCover
          kategori={berita.kategori}
          inisialKlub={berita.inisialKlub}
          logoKlub={berita.logoKlub}
          aksen={berita.aksen}
          tinggi="h-56 sm:h-64"
        />

        <div className="p-7 sm:p-10">
          <h1 className="text-3xl font-extrabold leading-tight text-slate-900 md:text-4xl">
            {berita.judul}
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-5 border-b border-slate-100 pb-6 text-sm text-gray-500">
            <span className="inline-flex items-center gap-1.5">
              <CalendarIcon className="h-4 w-4 text-green-600" />
              {berita.tanggal}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <UserIcon className="h-4 w-4 text-green-600" />
              {berita.penulis}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ClockIcon className="h-4 w-4 text-green-600" />
              {berita.waktuBaca}
            </span>
          </div>

          <div className="mt-8 space-y-5 text-base leading-8 text-gray-700 sm:text-lg">
            {berita.isi.map((paragraf, index) => (
              <p key={index}>{paragraf}</p>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-2 border-t border-slate-100 pt-6">
            {berita.tag.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-slate-100 px-3.5 py-1 text-xs font-semibold text-slate-700"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </article>

      {/* Berita Terkait */}
      <section className="mt-14">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-extrabold text-slate-900">
            Baca Berita Lainnya
          </h2>
          <Link
            href="/berita"
            className="text-sm font-semibold text-green-600 hover:underline"
          >
            Semua Berita →
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {beritaTerkait.map((item) => (
            <Link
              key={item.id}
              href={`/berita/${item.id}`}
              className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-green-300 hover:shadow-md"
            >
              <span className="text-xs font-bold text-green-600">
                {item.kategori}
              </span>
              <h3 className="mt-2 font-bold leading-snug text-slate-900 group-hover:text-green-600">
                {item.judul}
              </h3>
              <p className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
                Baca artikel
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

export default function DetailBerita({ params }) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl px-6 py-14">
          <div className="h-80 animate-pulse rounded-2xl bg-slate-200" />
        </div>
      }
    >
      <DetailKonten params={params} />
    </Suspense>
  );
}
