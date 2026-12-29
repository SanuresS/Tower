import Link from "next/link";
import { notFound } from "next/navigation";
import PageContainer from "@/components/layout/PageContainer";
import Records from "@/components/ui/Records";
import archives from "@/data/archives.json";
import { factions } from "@/data/factions";

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(archives).map(id => ({ id }));
}

export default async function Archive({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const faction = factions.find(item => item.id === id);
  if (!faction || !Object.hasOwn(archives, id)) notFound();
  return <PageContainer title={faction.name} subtitle={faction.type === "religion"
    ? "Верования и институты. Ниже изложено учение конфессии."
    : "История и свидетельства. Версии самих обществ могут расходиться."}>
    <article className="reference">
      <Link href={`/factions?highlight=${id}`}>← К карточке и связям</Link>
      <Records blocks={archives[id as keyof typeof archives]}/>
      <Link href="/economy">Экономика и связь →</Link>
    </article>
  </PageContainer>;
}
