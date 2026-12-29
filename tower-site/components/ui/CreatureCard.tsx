import Image from "next/image";
import Link from "next/link";
import {
  type Creature,
  categoryLabels,
  habitatLabels,
  dangerLabels,
  categoryColors,
  habitatColors,
} from "@/data/bestiary";
import { Scale } from "./Indicators";
const risk = ["", "#78d5a5", "#bed576", "#f6c361", "#ff9358", "#ff6f63"];
export function Portrait({ x }: { x: Creature }) {
  return (
    <Image
      unoptimized
      width={640}
      height={340}
      src={x.image || "/pictures/none.png"}
      alt=""
    />
  );
}
export function CreatureStats({ x }: { x: Creature }) {
  const levels = ["upper", "middle", "lower"] as const;
  const names = ["Верхние", "Средние", "Нижние"];
  return (
    <>
      <div className="badges">
        <span className="badge">
          <i style={{ background: categoryColors[x.category] }} />
          {categoryLabels[x.category]}
        </span>
        <span className="badge">
          <i style={{ background: habitatColors[x.habitat] }} />
          {habitatLabels[x.habitat]}
        </span>
      </div>
      <div className="gauges">
        <div title={dangerLabels[x.dangerLevel]}>
          <strong style={{ color: risk[x.dangerLevel] }}>Опасность</strong>
          <Scale
            label="Опасность"
            value={x.dangerLevel}
            color={risk[x.dangerLevel]}
          />
        </div>
        <small>Встречаемость</small>
        {levels.map((k, i) => (
          <div key={k}>
            <span>
              <span className="floorSign" aria-hidden>
                {["↑", "↔", "↓"][i]}
              </span>
              {names[i]}
            </span>
            <Scale label={names[i]} value={x.encounter[k]} color="#87cbd5" />
          </div>
        ))}
      </div>
    </>
  );
}
export default function CreatureCard({ x }: { x: Creature }) {
  return (
    <>
      <Portrait x={x} />
      <h2>{x.name}</h2>
      <CreatureStats x={x} />
      <p>{x.classification}</p>
      <small>Демоверсия / Опасность — {dangerLabels[x.dangerLevel]}</small>
      <p>{x.description}</p>
      {x.id === "csu" && <Link href="/lore#csu-nodes">Истории 16 узлов →</Link>}
    </>
  );
}
