import {
  type Faction,
  type RelationTone,
  type MilitaryUnit,
  mobilityLabels,
  weaponLevelLabels,
  relationToneLabels,
  relationToneOrder,
} from "@/data/factions";
import { religionLabels, religionColors } from "@/data/types";
import { Scale } from "./Indicators";
const colors = [
  "#ff7765",
  "#ffc35c",
  "#b2b7c8",
  "#89cef1",
  "#76ddbd",
  "#93df74",
];
const ranks = {
  chaotic: "Хаотичная",
  loose: "Слабая",
  organized: "Организованная",
  disciplined: "Дисциплинированная",
  highly_organized: "Высокая",
};
export function Alignment({ tone }: { tone: RelationTone }) {
  const current = relationToneOrder.indexOf(tone);
  return (
    <span className="alignment" style={{ color: colors[current] }}>
      <span aria-hidden>
        {colors.map((c, i) => (
          <i key={c} style={{ background: i === current ? c : undefined }} />
        ))}
      </span>
      {relationToneLabels[tone]}
    </span>
  );
}
export function Contacts({ f }: { f: Faction }) {
  return (
    <div className="contacts">
      {relationToneOrder.map((tone, i) => {
        const count = f.relations?.filter((r) => r.tone === tone).length;
        return count ? (
          <span key={tone} style={{ color: colors[i] }}>
            {relationToneLabels[tone]} <b>{count}</b>
          </span>
        ) : null;
      })}
    </div>
  );
}
export function Faith({ f }: { f: Faction }) {
  if (f.type === "religion" || f.religion === "none") return null;
  return (
    <span className="faith">
      <svg
        aria-hidden
        width="20"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke={religionColors[f.religion]}
        strokeWidth="2"
      >
        <path d="M12 1L21 12L12 23L3 12Z M12 6V18M7 12H17" />
      </svg>
      {religionLabels[f.religion]}
    </span>
  );
}
export function Unit({ m }: { m: MilitaryUnit }) {
  const rows = [
    ["Подвижность", mobilityLabels, m.mobility, "#81c9fa"],
    ["Организация", ranks, m.organization, "#c5a1f7"],
    ["Вооружение", weaponLevelLabels, m.weaponLevel, "#ff927a"],
  ] as const;
  return (
    <section className="unit">
      <h3>
        {m.name}
        <small>{m.count}</small>
      </h3>
      <div className="gauges">
        {rows.map(([title, map, key, tint]) => (
          <div key={title}>
            <span>
              {title}
              <span className="qualifier">
                {(map as Record<string, string>)[key]}
              </span>
            </span>
            <Scale
              label={title}
              value={Object.keys(map).indexOf(key) + 1}
              color={tint}
            />
          </div>
        ))}
      </div>
      <p>{m.role}</p>
    </section>
  );
}
