import Link from "next/link";
import TowerSlice from "@/components/ui/TowerSlice";
import { zones, bounds } from "@/components/ui/ZonePanel";
export default function TowerPreview() {
  return (
    <section className="preview">
      <h2>Архитектура Башни</h2>
      <p>Около 100 км завершённых этажей. Три вложенные конструкции.</p>
      <TowerSlice />
      {zones.map((x, i) => (
        <Link className="zoneLink" href={"/tower#" + x.id} key={x.id}>
          {x.name}
          <small>{bounds(i)}</small>
        </Link>
      ))}
    </section>
  );
}
