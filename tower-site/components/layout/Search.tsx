import { useState } from "react";

import { loreSections, terminology } from "@/data/lore";
import { towerSections } from "@/data/tower";
import { creatures } from "@/data/bestiary";
import { cities } from "@/data/cities";
import { factions } from "@/data/factions";
import economy from "@/data/economy.json";
import { normalize } from "@/lib/navigation";
import Modal from "@/components/ui/Modal";
const index = [
  ...loreSections.map((x) => [x.title, "История", "/lore#" + x.id]),
  ...terminology.map((x, i) => [x.term, "Словарь", "/lore#term-" + i]),
  ...towerSections.map((x) => [x.name, "Башня", "/tower#section-" + x.id]),
  ...creatures.map((x) => [x.name, "Существа", "/bestiary#creature-" + x.id]),
  ...factions.map((x) => [x.name, "Фракции", "/factions?highlight=" + x.id]),
  ...cities.map((x) => [x.name, "Города", "/cities?highlight=" + x.id]),
  ...economy.coins.map((x, i) => [x.name, "Валюта", "/economy#coin-" + i]),
];
export default function Search({ close }: { close: () => void }) {
  const [q, set] = useState("");
  const hits = index.filter(([name]) => normalize(name).includes(normalize(q)));
  return (
    <Modal close={close} title="Поиск по Башне">
      <h2>Поиск по Башне</h2>
      <input
        autoFocus
        type="search"
        placeholder="Название или термин"
        aria-label="Название или термин"
        value={q}
        onChange={(e) => set(e.target.value)}
      />
      {q &&
        (!hits.length ? (
          <p>Совпадений нет</p>
        ) : (
          hits.map(([name, group, url]) => (
            <a
              className="hit"
              key={url}
              href={url}
              onClick={(e) => {
                if (e.ctrlKey || e.metaKey || e.shiftKey) return;
                if (e.currentTarget.href === location.href) {
                  e.preventDefault();
                  location.reload();
                }
                close();
              }}
            >
              {name}
              <small>{group}</small>
            </a>
          ))
        ))}
    </Modal>
  );
}
