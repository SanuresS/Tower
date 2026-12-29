"use client";
import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import FilterBar, { useFilters } from "@/components/ui/FilterBar";
import { Faith, Unit } from "@/components/ui/Politics";
import { cities } from "@/data/cities";
import Seal from "@/components/ui/Seal";
import Records from "@/components/ui/Records";
import PageContainer from "@/components/layout/PageContainer";
import societies from "@/data/societies.json";
import { factions, locationLabels, factionTypeLabels } from "@/data/factions";
import { normalize } from "@/lib/navigation";
export default function Factions() {
  return (
    <PageContainer
      page={4}
      subtitle="Общества, кланы и верования"
      art="tihonya.png"
    >
      <Suspense fallback={<p>Загрузка фракций…</p>}>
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
  const f = useFilters(),
    { query = "", zone, type } = f.values;
  const rows = factions.filter(
    (x) =>
      normalize(x.name).includes(normalize(query)) &&
      (!zone || x.zone === zone) &&
      (!type || x.type === type),
  );
  useEffect(() => {
    if (id)
      document
        .getElementById("faction-" + id)
        ?.scrollIntoView({ block: "center" });
  }, [id]);
  return (
    <>
      <FilterBar reset={f.reset} count={rows.length} total={factions.length}>
        {f.input()}
        {f.select("zone", "Все зоны", locationLabels)}
        {f.select("type", "Все типы", factionTypeLabels)}
      </FilterBar>
      <details>
        <summary>Регионы и типы поселений</summary>
        <Records blocks={societies} />
      </details>
      <div className="roster">
        {rows.map((x) => (
          <section
            className={id === x.id ? "highlight" : ""}
            key={x.id}
            id={"faction-" + x.id}
          >
            <Link className="rosterTitle" href={"/archive/" + x.id}>
              <Seal id={x.id} />
              <div>
                <small>{locationLabels[x.zone]}</small>
                <h3>{x.name} ↗</h3>
                {factionTypeLabels[x.type]}, {x.population}
              </div>
            </Link>
            <Faith f={x} />
            <p>
              {x.description
                .split(/(?<=\.)\s/)
                .slice(0, x.description.startsWith("«") ? 2 : 1)
                .join(" ")}
            </p>
            <Summary f={x} />
          </section>
        ))}
      </div>
    </>
  );
}

const icons = [
  "M2 21V10H8V21M8 21V3H16V21M16 21V13H22V21ZM11 7H13M11 11H13M11 15H13",
  "M3 3L7 4L20 18M21 3L17 4L4 18M3 14L9 20M15 20L21 14",
  "M12 2L21 6V12Q20 18 12 22Q4 18 3 12V6ZM8 12L11 15L16 9",
];
function Summary({ f }: { f: (typeof factions)[number] }) {
  const entries = [
    {
      name: f.type === "religion" ? "Центры" : "Поселения",
      count: f.cities.length,
    },
    { name: "Подразделения", count: f.military?.length },
    { name: "Под защитой", count: f.protectedCommunities?.length },
  ];
  const [active, set] = useState(f.military?.length ? 1 : -1);
  return (
    <>
      <div className="totals">
        {entries.map(({ name, count }, i) =>
          count ? (
            <button
              key={name}
              aria-expanded={active === i}
              onClick={() => set(active === i ? -1 : i)}
            >
              <b>
                <svg
                  width="23"
                  height="23"
                  aria-hidden
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <path d={icons[i]} />
                </svg>
                {count}
              </b>
              {name}
            </button>
          ) : null,
        )}
      </div>
      {active === 1 && f.military?.map((m) => <Unit key={m.name} m={m} />)}
      {active === 0 &&
        f.cities.map((name, i) => {
          const c = cities.find((c) => c.id === f.cityIds[i]);
          return c ? (
            <Link
              className="zoneLink"
              href={"/cities?highlight=" + c.id}
              key={name}
            >
              {name}
              {c.specialization.includes("capital") ? " (столица)" : ""} ↗
            </Link>
          ) : (
            <p key={name}>{name}</p>
          );
        })}
      {active === 2 &&
        f.protectedCommunities?.map((c) => (
          <Link
            className="zoneLink"
            href={
              c.id
                ? "/cities?highlight=" + c.id
                : "/archive/" + f.id + "#protected"
            }
            key={c.name}
          >
            {c.name} ↗
          </Link>
        ))}
      <Link className="openFile" href={"/archive/" + f.id}>
        Открыть досье　↗
      </Link>
    </>
  );
}
