"use client";
import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import FilterBar, { useFilters } from "@/components/ui/FilterBar";
import PageContainer from "@/components/layout/PageContainer";
import Modal from "@/components/ui/Modal";
import {
  Metric,
  Size,
  Specialties,
  indicators,
  valuesOf,
  Beliefs,
} from "@/components/ui/Indicators";
import CityCard from "@/components/ui/CityCard";
import {
  cities,
  cityZoneLabels,
  cityFactionLabels,
  citySizeLabels,
  type City,
  citySpecializationLabels,
} from "@/data/cities";
import { religionLabels } from "@/data/types";
import { normalize } from "@/lib/navigation";
const beliefs = Object.fromEntries(
  Object.entries(religionLabels).filter(([id]) =>
    cities.some((x) => x.religions.some((r) => r.religion === id)),
  ),
);
export default function Cities() {
  return (
    <PageContainer page={5} subtitle="Поселения Башни и общины под защитой">
      <Suspense fallback={<p>Загрузка городов…</p>}>
        <Selected />
      </Suspense>
    </PageContainer>
  );
}
function Selected() {
  const id = useSearchParams().get("highlight");
  return <Directory key={id} id={id} />;
}
function Directory({ id }: { id: string | null }) {
  const [active, set] = useState(cities.find((x) => x.id === id));
  const [sorting, sort] = useState(0);
  const [pinned, pin] = useState<City[]>([]);
  function toggle(x: City) {
    pin((p) =>
      p.includes(x) ? p.filter((c) => c !== x) : p.length < 3 ? [...p, x] : p,
    );
  }
  const f = useFilters(),
    { query = "", zone, faction, size, spec, belief } = f.values;
  const rows = cities.filter(
    (x) =>
      normalize(x.name).includes(normalize(query)) &&
      (!zone || x.zone === zone) &&
      (!faction || x.factionId === faction) &&
      (!size || x.size === size) &&
      (!spec || x.specialization.some((s) => s === spec)) &&
      (!belief ||
        x.religions.some((r) => r.religion === belief && r.percent > 0)),
  );
  const column = Math.abs(sorting) - 1;
  if (sorting)
    rows.sort(
      (a, b) =>
        Math.sign(sorting) * (valuesOf(b)[column] - valuesOf(a)[column]),
    );
  return (
    <>
      <FilterBar
        reset={() => {
          f.reset();
          sort(0);
        }}
        count={rows.length}
        total={cities.length}
      >
        {f.input()}
        {f.select("faction", "Все общества", cityFactionLabels)}
        {f.select("zone", "Все зоны", cityZoneLabels)}
        {f.select("size", "Размер", citySizeLabels)}
        {f.select("spec", "Специализация", citySpecializationLabels)}
        {f.select("belief", "Убеждения", beliefs)}
        <select
          value={sorting}
          aria-label="Сортировка"
          onChange={(e) => sort(Number(e.target.value))}
        >
          <option value={0}>Исходный порядок</option>
          {indicators.flatMap((h, i) =>
            [1, -1].map((dir) => (
              <option key={dir * (i + 1)} value={dir * (i + 1)}>
                {h} {dir === 1 ? "↓" : "↑"}
              </option>
            )),
          )}
        </select>
      </FilterBar>
      {pinned.length > 0 && (
        <section className="comparison">
          <div>
            <h3>Сравнение поселений</h3>
            <button onClick={() => pin([])}>Очистить ×</button>
          </div>
          {pinned.length === 1 && (
            <p>
              Выберите ещё одно или два поселения. При смене фильтров выбор
              сохранится.
            </p>
          )}
          <div className="compareGrid">
            {pinned.map((x) => (
              <div key={x.id}>
                <button
                  onClick={() => toggle(x)}
                  aria-label={"Убрать " + x.name}
                >
                  {x.name} ×
                </button>
                <Size city={x} />
                {x.estimated && <small className="estimate">Оценка</small>}
                <div className="gauges">
                  {valuesOf(x).map((n, i) => (
                    <div key={i}>
                      {indicators[i]}
                      <Metric n={n} index={i} />
                    </div>
                  ))}
                </div>
                <Beliefs shares={x.religions} />
              </div>
            ))}
          </div>
        </section>
      )}
      <details>
        <summary>Как читать показатели городов ЕВА</summary>
        <p>
          Показатели Таткабата и Сарты оценочные. В источнике есть две номерные
          записи без названий. Их соответствие этим городам не установлено.
        </p>
        <Link href="/archive/military#eva-cities">Читать о городах ЕВА →</Link>
      </details>
      <div className="scroll">
        <table className="cities">
          <thead>
            <tr>
              <th scope="col">Поселение</th>
              <th scope="col">Принадлежность</th>
              {indicators.map((h, i) => (
                <th
                  key={h}
                  scope="col"
                  aria-sort={
                    column === i
                      ? sorting > 0
                        ? "descending"
                        : "ascending"
                      : "none"
                  }
                >
                  <button
                    onClick={() => sort(sorting === i + 1 ? -i - 1 : i + 1)}
                  >
                    {h} {column === i ? (sorting > 0 ? "↓" : "↑") : "↕"}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((x) => (
              <tr id={"city-" + x.id} key={x.id}>
                <td>
                  <button onClick={() => set(x)}>{x.name} ↗</button>
                  <Size city={x} />
                  {x.estimated && <small className="estimate">Оценка</small>}
                  <Specialties city={x} />
                  <button
                    className="compareToggle"
                    aria-pressed={pinned.includes(x)}
                    disabled={!pinned.includes(x) && pinned.length >= 3}
                    onClick={() => toggle(x)}
                  >
                    {pinned.includes(x) ? "✓ В сравнении" : "+ Сравнить"}
                  </button>
                </td>
                <td>
                  {x.factionId === "independent" ? (
                    x.factionName
                  ) : (
                    <Link href={"/factions?highlight=" + x.factionId}>
                      {x.factionName}
                    </Link>
                  )}
                </td>
                <td>
                  <Metric n={x.religiosity} index={0} />
                </td>
                <td>
                  <Metric n={x.powerStability} index={1} />
                </td>
                <td>
                  <Metric n={x.crimeLevel} index={2} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {active && (
        <Modal title={active.name} close={() => set(undefined)}>
          <CityCard x={active} />
        </Modal>
      )}
    </>
  );
}
