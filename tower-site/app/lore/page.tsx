"use client";
import Link from "next/link";
import { useState } from "react";
import PageContainer from "@/components/layout/PageContainer";
import FilterBar, { Switches, useFilters } from "@/components/ui/FilterBar";
import {
  loreSections,
  terminology,
  termCategoryLabels,
  eraLabels,
  type Terminology,
} from "@/data/lore";
import { creatures } from "@/data/bestiary";
import { factions } from "@/data/factions";
import chronology from "@/data/chronology.json";
import { normalize, num } from "@/lib/navigation";
import { useFragment } from "@/lib/useFragment";
function Links({
  item,
}: {
  item: Pick<Terminology, "relatedCreatures" | "relatedFactions">;
}) {
  return (
    <div className="links">
      {item.relatedCreatures?.map((id) => (
        <Link key={id} href={"/bestiary#creature-" + id}>
          {creatures.find((x) => x.id === id)?.name} ↗
        </Link>
      ))}
      {item.relatedFactions?.map((id) => (
        <Link key={id} href={"/factions?highlight=" + id}>
          {factions.find((x) => x.id === id)?.name} ↗
        </Link>
      ))}
    </div>
  );
}
export default function Lore() {
  const hash = useFragment();
  return (
    <PageContainer
      page={1}
      subtitle="Катастрофа и её свидетели"
      art="angel.jpg"
    >
      <Reader key={hash} hash={hash} />
    </PageContainer>
  );
}
function Reader({ hash }: { hash: string }) {
  const [tab, set] = useState(hash.startsWith("term-") ? 2 : 0);
  const [index, chapter] = useState(
    Math.max(
      0,
      loreSections.findIndex((x) => x.id === (hash || "apocalypse")),
    ),
  );
  const x = loreSections[index],
    f = useFilters(),
    { query = "", category } = f.values;
  const terms = terminology.filter(
    (t) =>
      (!category || t.category === category) &&
      normalize(t.term + " " + t.definition).includes(normalize(query)),
  );
  return (
    <>
      <Switches
        items={["История", "Хронология", "Словарь"]}
        active={tab}
        onChange={set}
      />
      {tab === 0 ? (
        <div className="reading">
          <div className="chapters">
            {loreSections.map((s, i) => (
              <button
                key={s.id}
                aria-pressed={index === i}
                onClick={() => {
                  chapter(i);
                  history.replaceState(null, "", "#" + s.id);
                }}
              >
                <small>{num(i + 1)}</small>
                {s.title}
              </button>
            ))}
          </div>
          <article id={x.id}>
            <small>
              {eraLabels[x.era]}　/　{x.timelineYear}
            </small>
            <h2>{x.title}</h2>
            {x.content.split("\n\n").map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            {x.quote && <blockquote>{x.quote}</blockquote>}
            <Links item={x} />
          </article>
        </div>
      ) : tab === 1 ? (
        <article className="timeline">
          <p>
            Год 0 — начало апокалипсиса. «450 лет Умирающего Бога» — народное
            название периода 0–500. Великая изоляция закончилась в 500 году.
            Дата начала игры неизвестна.
          </p>
          {chronology.map((e, i) => (
            <div key={e.title}>
              {chronology[i - 1]?.region !== e.region && <h2>{e.region}</h2>}
              <details>
                <summary>
                  <small>{e.date}</small>
                  {e.title}
                </summary>
                <p>{e.excerpt}</p>
                {e.owner && (
                  <Link href={"/archive/" + e.owner + "#history"}>История общества →</Link>
                )}
              </details>
            </div>
          ))}
        </article>
      ) : (
        <article>
          <FilterBar
            count={terms.length}
            total={terminology.length}
            reset={f.reset}
          >
            {f.input("Поиск по термину и определению")}
            {f.select("category", "Все категории", termCategoryLabels)}
          </FilterBar>
          {terms.map((t) => {
            const key = "term-" + terminology.indexOf(t);
            return (
              <details key={key} id={key} open={hash === key || undefined}>
                <summary>
                  {t.term}
                  <small>{termCategoryLabels[t.category]}</small>
                </summary>
                <p>{t.definition}</p>
                <Links item={t} />
              </details>
            );
          })}
        </article>
      )}
    </>
  );
}
