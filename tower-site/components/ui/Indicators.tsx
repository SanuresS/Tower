import {
  type City,
  citySizeLabels,
  citySpecializationLabels,
} from "@/data/cities";
import { religionColors, religionLabels } from "@/data/types";
import SpecIcon from "./SpecIcon";

export function Scale({
  value,
  color,
  label,
}: {
  value: number;
  color: string;
  label: string;
}) {
  return (
    <span
      role="img"
      aria-label={label + " " + value + " из 5"}
      className="rating"
    >
      <span aria-hidden>
        {[1, 2, 3, 4, 5].map((i) => (
          <i key={i} style={{ background: i <= value ? color : undefined }} />
        ))}
      </span>
      {value}/5
    </span>
  );
}
export const indicators = ["Религиозность", "Стабильность", "Преступность"];
export const valuesOf = (x: City) => [
  x.religiosity,
  x.powerStability,
  x.crimeLevel,
];
export function Metric({ n, index }: { n: number; index: number }) {
  const color =
    index === 0
      ? "#c5a1f7"
      : `hsl(${(index === 1 ? n : 100 - n) * 1.48 + 4} 65% 64%)`;
  return (
    <span className="progress">
      <span>
        <i style={{ width: n + "%", backgroundColor: color }} />
      </span>
      {n}%
    </span>
  );
}
export function Size({ city }: { city: City }) {
  const level = ["outpost", "small", "city", "large", "hive"].indexOf(
    city.size,
  );
  return (
    <span className="settlement">
      <span aria-hidden>
        {[0, 1, 2, 3, 4].map((i) => (
          <i key={i} className={i <= level ? "full" : ""} />
        ))}
      </span>
      {citySizeLabels[city.size]}
    </span>
  );
}
export function Specialties({ city }: { city: City }) {
  return (
    <span className="badges">
      {city.specialization.map((s) => (
        <span className="badge" key={s}>
          <SpecIcon spec={s} color="#ffb571" />
          {citySpecializationLabels[s]}
        </span>
      ))}
    </span>
  );
}
export function Beliefs({
  shares,
  compact = false,
}: {
  shares: City["religions"];
  compact?: boolean;
}) {
  const parts = shares.map((r) => ({
    ...r,
    label: religionLabels[r.religion],
    color: religionColors[r.religion],
  }));
  return (
    <div className="distribution">
      <div className="stack" aria-hidden>
        {parts.map((r) => (
          <i
            title={r.label + " " + r.percent + "%"}
            key={r.religion}
            style={{ background: r.color, width: r.percent + "%" }}
          />
        ))}
      </div>
      {!compact &&
        parts.map((r) => (
          <div key={r.religion}>
            <i className="dot" style={{ background: r.color }} />
            {r.label}
            <strong>{r.percent}%</strong>
          </div>
        ))}
    </div>
  );
}
