import Link from "next/link";
import { loreSections } from "@/data/lore";
export default function LorePreview() {
  return (
    <section className="preview">
      <h2>Лор мира</h2>
      <p>
        Над Башней парит неподвижное тело. Исходящее от него Поле люди называют
        Голосом Бога. Кто зовёт их наверх?
      </p>
      <div className="chapters">
        {loreSections
          .filter((s) =>
            ["central-story", "apocalypse", "renaissance"].includes(s.id),
          )
          .map((s) => (
            <Link key={s.id} href={"/lore#" + s.id} className="rel">
              {s.title}
              <small>{s.timelineYear} ↗</small>
            </Link>
          ))}
      </div>
    </section>
  );
}
