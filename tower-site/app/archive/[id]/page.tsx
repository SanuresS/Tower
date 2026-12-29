import { notFound } from "next/navigation";
import { factions } from "@/data/factions";
import FactionCard from "@/components/ui/FactionCard";
export const dynamicParams = false;
export function generateStaticParams() {
  return factions.map(({ id }) => ({ id }));
}
export default async function Archive({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const f = factions.find((x) => x.id === id);
  if (!f) notFound();
  return <FactionCard f={f} />;
}
