export default function BeritaLayout({ children }) {
  return (
    <section>
      <div className="border-b border-green-200 bg-green-50/90">
        <div className="mx-auto flex max-w-6xl items-center gap-2.5 px-6 py-2.5 text-xs text-green-800 sm:text-sm">
          <span className="shrink-0 rounded-md bg-green-600 px-2 py-0.5 text-[11px] font-bold uppercase text-white">
            Info
          </span>
          <p>
            Berita pada bagian ini menggunakan data contoh untuk keperluan
            praktikum (Nested Layout{" "}
            <code className="rounded bg-green-100 px-1.5 py-0.5 font-mono text-xs">
              app/berita/layout.js
            </code>
            ).
          </p>
        </div>
      </div>

      {children}
    </section>
  );
}
