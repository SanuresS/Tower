import Link from "next/link";
import {
  type Faction,
  locationLabels,
  factionTypeLabels,
} from "@/data/factions";
import { religionLabels } from "@/data/types";
import {
  cities,
  citySizeLabels,
  citySpecializationLabels,
} from "@/data/cities";
import archives from "@/data/archives.json";
import { Alignment, Faith, Unit, Contacts } from "./Politics";
import Records, { type Block } from "./Records";
import DossierTabs from "./DossierTabs";
import Seal from "./Seal";

// Block ranges in the v8 archive. Unclassified passages stay in the overview.
type Topic =
  "overview" | "towns" | "army" | "protected" | "history" | "relations";
type Ranges = Partial<Record<Topic, [number, number]>>;
const chapters: Record<string, Ranges> = {
  zubakkar: {
    towns: [2, 6],
    army: [7, 7],
    protected: [10, 14],
    history: [15, 21],
    relations: [28, 34],
  },
  gantal: {
    towns: [2, 4],
    army: [5, 7],
    protected: [10, 16],
    history: [17, 19],
    relations: [25, 31],
  },
  barzakh: {
    towns: [2, 6],
    army: [7, 9],
    protected: [12, 18],
    history: [19, 21],
    relations: [28, 34],
  },
  lamashtu: {
    towns: [3, 6],
    army: [7, 7],
    protected: [10, 15],
    history: [16, 18],
    relations: [22, 27],
  },
  askari: {
    towns: [2, 4],
    army: [5, 8],
    protected: [11, 16],
    history: [17, 22],
    relations: [35, 42],
  },
  coalition: { history: [3, 8], towns: [22, 46] },
  military: {
    history: [3, 8],
    army: [37, 43],
    towns: [44, 52],
    relations: [53, 53],
  },
};
function organize(f: Faction) {
  const blocks: Block[] = archives[f.id as keyof typeof archives] ?? [];
  const sections: Record<Topic, Block[]> = {
    overview: [],
    towns: [],
    army: [],
    protected: [],
    history: [],
    relations: [],
  };
  const trade: string[][] = [[], []];
  const ranges = chapters[f.id] ?? {};
  for (let i = 0; i < blocks.length; i++) {
    const block = blocks[i];
    let topic =
      (Object.keys(ranges) as Topic[]).find((k) => {
        const [a, b] = ranges[k]!;
        return i >= a && i <= b;
      }) ?? "overview";
    if ("head" in block) {
      if (i === 0) {
        if (!f.cities.length)
          for (const [field, text] of block.rows)
            if (field === "Поселения") sections.overview.push({ text });
        continue;
      }
      if (
        block.head[0] === "Подразделение" &&
        f.military?.length === block.rows.length &&
        block.rows.every(
          ([name, count], index) =>
            name.split("\n")[0] === f.military?.[index].name &&
            count === f.military[index].count,
        )
      )
        continue;
      if (
        block.head[0] === "Дата или период" ||
        (block.head[0] === "Поле" &&
          blocks[i - 1] &&
          "head" in blocks[i - 1] &&
          (blocks[i - 1] as { head: string[] }).head[0] === "Дата или период")
      )
        topic = "history";
      if (block.head[1] === "Религиозность, %") {
        const detail = blocks[i + 1];
        if (!detail || !("head" in detail) || detail.head[1] !== "Тип")
          throw Error("Нет описания поселений " + f.id);
        const key = topic === "protected" ? "protected" : "towns";
        const rows = block.rows.map(([name, ...stats]) => {
          const row = detail.rows.find((r) => r[0] === name);
          if (!row) throw Error("Нет сведений о городе " + name);
          return [name + "\n" + row[1], row[2], ...stats, row[3]];
        });
        const table = sections[key].find(
          (x) => "head" in x && x.head[0] === "Поселение и тип",
        );
        if (table && "rows" in table) table.rows.push(...rows);
        else
          sections[key].unshift({
            head: [
              "Поселение и тип",
              "Специализация",
              ...block.head.slice(1),
              "Убеждения",
            ],
            rows,
          });
        i++;
        continue;
      }
    } else {
      const deal = block.text.match(/^Ключевой (экспорт|импорт):\s*(.+)/i);
      if (deal) {
        trade[deal[1].toLowerCase() === "импорт" ? 0 : 1] = deal[2]
          .replace(/\.$/, "")
          .split(f.id === "zubakkar" ? /,\s*/ : /;\s*/)
          .filter(Boolean);
        continue;
      }
      if (
        (topic === "protected" &&
          (/^Крыш[еи]вание:/.test(block.text) ||
            f.protectedCommunities?.some((c) =>
              c.description.includes(block.text),
            ) ||
            (f.id === "askari" && i === 14))) ||
        block.text === "Кочевые:" ||
        block.text === f.description ||
        /^(Города|Поселения Коалиции|Внешняя политика):\s*$/i.test(block.text)
      )
        continue;
    }
    sections[topic].push(block);
  }
  const estimates = cities.filter((c) => c.factionId === f.id && c.estimated);
  if (estimates.length) {
    const table = sections.towns.find(
      (x) => "head" in x && x.head[0] === "Поселение и тип",
    );
    if (table && "rows" in table)
      table.rows.unshift(
        ...estimates.map((c) => [
          c.name + "\n" + citySizeLabels[c.size] + "\nОценочные показатели",
          c.specialization.map((s) => citySpecializationLabels[s]).join(", "),
          String(c.religiosity),
          String(c.powerStability),
          String(c.crimeLevel),
          c.religions
            .map((r) => religionLabels[r.religion] + " " + r.percent + "%")
            .join("\n"),
        ]),
      );
  }
  return { sections, trade };
}
export default function FactionCard({ f }: { f: Faction }) {
  const { sections: s, trade } = organize(f);
  const items = [
    {
      id: "overview",
      title: f.type === "religion" ? "Учение" : "Обзор",
      body: (
        <>
          <p>{f.description}</p>
          {f.hasArchive && (
            <p className="hint">
              {f.type === "religion"
                ? "Здесь изложено учение конфессии."
                : "Версии самих обществ могут расходиться."}
            </p>
          )}
          <Records blocks={s.overview} />
          <Link href="/economy">Экономика и связь →</Link>
        </>
      ),
    },
  ];
  if (f.cities.length || s.towns.length)
    items.push({
      id: f.id === "military" ? "eva-cities" : "towns",
      title: f.type === "religion" ? "Центры" : "Поселения",
      body: (
        <>
          <div className="cityIndex">
            {f.cities.map((name, i) => {
              const c = cities.find((x) => x.id === f.cityIds[i]);
              return c ? (
                <Link key={name} href={"/cities?highlight=" + c.id}>
                  {name} ↗
                </Link>
              ) : (
                <span key={name}>{name}</span>
              );
            })}
          </div>
          <Records blocks={s.towns} />
        </>
      ),
    });
  if (f.military || s.army.length)
    items.push({
      id: "army",
      title: "Войска",
      body: (
        <>
          {f.military?.map((m) => (
            <Unit key={m.name} m={m} />
          ))}
          {s.army.length > 0 && (
            <details>
              <summary>Состав, снаряжение и тактика</summary>
              <Records blocks={s.army} />
            </details>
          )}
        </>
      ),
    });
  if (f.protectedCommunities)
    items.push({
      id: "protected",
      title: "Под защитой",
      body: (
        <>
          <Records blocks={s.protected} />
          {f.protectedCommunities.map((c, i) => (
            <div key={c.name}>
              <h3>
                {c.id ? (
                  <Link href={"/cities?highlight=" + c.id}>{c.name} ↗</Link>
                ) : (
                  c.name
                )}
              </h3>
              <p>
                {f.id === "askari" && i === 2
                  ? archives.askari[14].text
                  : c.description}
              </p>
            </div>
          ))}
        </>
      ),
    });
  if (f.relations || s.relations.length)
    items.push({
      id: "relations",
      title: "Отношения",
      body: (
        <>
          <Contacts f={f} />
          {f.relations?.map((r) => (
            <div key={r.targetId}>
              <Link className="rel" href={"/archive/" + r.targetId}>
                {r.target}
                <Alignment tone={r.tone} />
              </Link>
              <p>{r.summary}</p>
            </div>
          ))}
          {s.relations.length > 0 && (
            <details>
              <summary>Подробности внешней политики</summary>
              <Records blocks={s.relations} />
            </details>
          )}
        </>
      ),
    });
  if (trade.some((t) => t.length))
    items.push({
      id: "trade",
      title: "Торговля",
      body: (
        <div className="trade">
          {trade.map((list, i) =>
            list.length ? (
              <section key={i}>
                <h2>{i ? "↗ Экспорт" : "↘ Импорт"}</h2>
                <ul>
                  {list.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </section>
            ) : null,
          )}
        </div>
      ),
    });
  if (s.history.length)
    items.push({
      id: "history",
      title: "История",
      body: <Records blocks={s.history} />,
    });
  return (
    <div className="dossier">
      <Link href={"/factions?highlight=" + f.id}>← К списку фракций</Link>
      <div className="identity">
        <Seal id={f.id} />
        <div>
          <small>
            {locationLabels[f.zone]} / {factionTypeLabels[f.type]} /{" "}
            {f.population}
          </small>
          <h1>{f.name}</h1>
          <Faith f={f} />
        </div>
      </div>
      <DossierTabs items={items} />
    </div>
  );
}
