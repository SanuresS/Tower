"use client";
import { useState } from "react";
import PageContainer from "@/components/layout/PageContainer";
import { Switches } from "@/components/ui/FilterBar";
import Modal from "@/components/ui/Modal";
import Rates from "@/components/ui/Rates";
import Records from "@/components/ui/Records";
import economy from "@/data/economy.json";
import { num } from "@/lib/navigation";
import { useFragment } from "@/lib/useFragment";
export default function Economy() {
  const hash = useFragment();
  return (
    <PageContainer page={6} subtitle="Торжище «Стык»　 /　 Нижние этажи">
      <Exchange hash={hash} key={hash} />
    </PageContainer>
  );
}
function Exchange({ hash }: { hash: string }) {
  const [mode, set] = useState(0),
    [selected, select] = useState(
      economy.coins.find((_, i) => hash === "coin-" + i),
    );
  return (
    <>
      <Switches
        items={["Обмен", "Валюты", "Радиосвязь и торговля"]}
        active={mode}
        onChange={set}
      />
      {mode === 0 ? (
        <div className="rates">
          <div>
            <h2>Обменные курсы</h2>
            <Rates />
          </div>
          <div className="coins">
            <small>Деньги нижних этажей</small>
            {economy.coins.map((c, i) => (
              <button key={c.name} onClick={() => select(c)}>
                <i>{num(i + 1)}</i>
                {c.name} ↗
              </button>
            ))}
          </div>
        </div>
      ) : (
        <article>
          {mode === 1 ? (
            economy.coins.map((c) => (
              <details key={c.name}>
                <summary>{c.name}</summary>
                <Records blocks={c.fields} />
              </details>
            ))
          ) : (
            <Records blocks={economy.intro} />
          )}
        </article>
      )}
      {selected && (
        <Modal title={selected.name} close={() => select(undefined)}>
          <h2>{selected.name}</h2>
          <Records blocks={selected.fields} />
        </Modal>
      )}
    </>
  );
}
