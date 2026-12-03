import KlasemenClient from "@/components/KlasemenClient";
import { klasemenLiga } from "@/lib/footballData";

export default function KlasemenPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <KlasemenClient klasemenData={klasemenLiga} />
    </div>
  );
}
