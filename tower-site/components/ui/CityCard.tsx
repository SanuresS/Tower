import Link from "next/link";
import { type City, cityZoneLabels } from "@/data/cities";
import { religionColors } from "@/data/types";
import {
  Beliefs,
  Size,
  Specialties,
  Metric,
  valuesOf,
  indicators,
} from "./Indicators";

export default function CityCard({ x }: { x: City }) {
  const stops = x.religions.map((r, i) => {
    const start = x.religions
      .slice(0, i)
      .reduce((sum, item) => sum + item.percent, 0);
    return (
      religionColors[r.religion] +
      " " +
      start +
      "% " +
      (start + r.percent) +
      "%"
    );
  });
  return (
    <>
      <small>{cityZoneLabels[x.zone]}</small>
      <h2>{x.name}</h2>
      <Size city={x} />
      <Specialties city={x} />
      <div className="cityOwner">
        {x.factionId === "independent" ? (
          x.factionName
        ) : (
          <Link href={"/factions?highlight=" + x.factionId}>
            {x.factionName} ↗
          </Link>
        )}
        {x.population && <span>Население — {x.population}</span>}
      </div>
      {x.estimated && (
        <p className="hint">
          Показатели и доли убеждений оценочные. В источнике точных значений для
          города нет.
        </p>
      )}
      <div className="gauges">
        {valuesOf(x).map((n, i) => (
          <div key={i}>
            {indicators[i]}
            <Metric n={n} index={i} />
          </div>
        ))}
      </div>
      <small>Убеждения жителей</small>
      <div className="beliefs">
        <div
          className="pie"
          aria-hidden
          style={{ background: "conic-gradient(" + stops.join(",") + ")" }}
        />
        <Beliefs shares={x.religions} />
      </div>
      <p>{x.description}</p>
    </>
  );
}
