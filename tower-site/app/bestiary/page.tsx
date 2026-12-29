"use client";
import { useState } from "react";
import PageContainer from "@/components/layout/PageContainer";
import FilterBar, { useFilters } from "@/components/ui/FilterBar";
import CreatureCard, {
  CreatureStats,
  Portrait,
} from "@/components/ui/CreatureCard";
import Modal from "@/components/ui/Modal";
import {
  creatures,
  categoryLabels,
  habitatLabels,
  dangerLabels,
} from "@/data/bestiary";
import { normalize } from "@/lib/navigation";
import { useFragment } from "@/lib/useFragment";
const habitats = Object.fromEntries(
  Object.entries(habitatLabels).filter(([id]) =>
    creatures.some((c) => c.habitat === id),
  ),
);
const danger = Object.fromEntries(
  Object.entries(dangerLabels).map(([k, v]) => [k, k + " — " + v]),
);
export default function Bestiary() {
  const hash = useFragment();
  return (
    <PageContainer
      page={3}
      art="otrazhen.jpg"
      subtitle="Опасность 1–5　 /　 Встречаемость 0–5　 /　 Демо"
    >
      <Catalogue key={hash} hash={hash} />
    </PageContainer>
  );
}
function Catalogue({ hash }: { hash: string }) {
  const [active, set] = useState(
    creatures.find((x) => hash === "creature-" + x.id),
  );
  const f = useFilters(),
    { query = "", category, habitat, risk, encounter } = f.values;
  const rows = creatures
    .filter(
      (x) =>
        normalize(
          x.name + " " + x.classification + " " + x.description,
        ).includes(normalize(query)) &&
        (!category || x.category === category) &&
        (!habitat || x.habitat === habitat) &&
        (!risk || x.dangerLevel === +risk) &&
        (!encounter || x.encounter[encounter as keyof typeof x.encounter] > 0),
    )
    .sort((a, b) => a.name.localeCompare(b.name, "ru"));
  return (
    <>
      <FilterBar reset={f.reset} count={rows.length} total={creatures.length}>
        {f.input("Поиск по названию и описанию…")}
        {f.select("category", "Все категории", categoryLabels)}
        {f.select("habitat", "Все ареалы", habitats)}
        {f.select("risk", "Опасность", danger)}
        {f.select("encounter", "Встречаемость выше нуля", {
          upper: "Верхние этажи",
          middle: "Средние этажи",
          lower: "Нижние этажи",
        })}
      </FilterBar>
      <p className="hint">
        Шкалы показывают опасность и частоту встреч на трёх уровнях Башни.
        Особые места обитания указаны в описаниях.
      </p>
      <div className="specimens">
        {rows.map((x) => (
          <button key={x.id} id={"creature-" + x.id} onClick={() => set(x)}>
            <Portrait x={x} />
            <div>
              <h3>{x.name}</h3>
              <CreatureStats x={x} />
            </div>
          </button>
        ))}
      </div>
      {active && (
        <Modal title={active.name} close={() => set(undefined)}>
          <CreatureCard x={active} />
        </Modal>
      )}
    </>
  );
}
