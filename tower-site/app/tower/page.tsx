"use client";
import { useState } from "react";
import ZonePanel, { zones, bounds } from "@/components/ui/ZonePanel";
import TowerSlice from "@/components/ui/TowerSlice";
import Records from "@/components/ui/Records";
import systems from "@/data/systems.json";
import { towerSections, babylonParts, sectionGroups } from "@/data/tower";
import { useFragment } from "@/lib/useFragment";
import { normalize, num } from "@/lib/navigation";
export default function Tower() {
  const hash = useFragment();
  return <Explorer key={hash} initial={hash} />;
}
function Explorer({ initial }: { initial: string }) {
  const start = zones.findIndex((x) => x.id === initial);
  const target = towerSections.find((x) => "section-" + x.id === initial);
  const [query, setQuery] = useState(""),
    [selected, select] = useState(start >= 0 ? start : 1),
    [all, setAll] = useState(!!target);
  const z = zones[selected],
    q = normalize(query);
  const found = towerSections.filter((x) => {
    const ranges = x.ranges ?? [[x.floorStart, x.floorEnd]];
    if (q)
      return /^\d+$/.test(q)
        ? ranges.some(([a, b]) => +q >= a && +q <= b)
        : normalize(x.name + " " + x.floors).includes(q);
    if (!all && (z.id === "buffer" || z.id === "life")) return x.zone === z.id;
    return (
      all ||
      ranges.some(
        ([a, b]) =>
          (b > z.floorStart && a < z.floorEnd) ||
          (a === b && a >= z.floorStart && a <= z.floorEnd),
      )
    );
  });
  return (
    <div className="tower">
      <ZonePanel
        active={selected}
        choose={(i) => {
          setQuery("");
          setAll(false);
          select(i);
          history.replaceState(null, "", "#" + zones[i].id);
        }}
      />
      <div className="section">
        <div className="plan">
          <TowerSlice active={z.id} />
          <div className="panorama">
            <small>Разрез Башни / зона 0{6 - selected}</small>
            <h1>{z.name}</h1>
            <strong>{bounds(selected)}</strong>
            <p>Шкала в этажах. Ширина условна.</p>
          </div>
        </div>
        <details>
          <summary>Условия на этажах</summary>
          <p>{z.description}</p>
        </details>
        <details>
          <summary>Три Вавилона и жизнеобеспечение</summary>
          <p>
            Проектная высота — 120 км. Завершённые этажи достигают примерно 100
            км. Строительство длилось около 6500 лет.
          </p>

          {babylonParts.map((x) => (
            <div key={x.id}>
              <h3>{x.name}</h3>
              <p>{x.description}</p>
            </div>
          ))}
          <Records blocks={systems} />
        </details>
        <h2>
          Секции <small>{num(found.length)}</small>
        </h2>
        <div className="controls">
          <input
            type="search"
            placeholder="Название или номер этажа…"
            aria-label="Поиск по всей Башне"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            onClick={() => {
              setAll(!all && !q);
              setQuery("");
            }}
          >
            {all || q ? "К выбранной зоне" : "Все секции"}
          </button>
        </div>
        {q && <small>Поиск по всей Башне</small>}
        {!found.length && <p>Секции не найдены.</p>}
        {sectionGroups.map((g) => {
          const items = found.filter((x) => x.zone === g.id);
          return items.length ? (
            <section key={g.id}>
              {(all || q) && <h3>{g.name}</h3>}
              {items.map((x) => (
                <details
                  key={x.id}
                  id={"section-" + x.id}
                  open={target === x || undefined}
                >
                  <summary>
                    {x.name}
                    <small>{x.floors}</small>
                  </summary>
                  <p>{x.description}</p>
                </details>
              ))}
            </section>
          ) : null;
        })}
      </div>
    </div>
  );
}
