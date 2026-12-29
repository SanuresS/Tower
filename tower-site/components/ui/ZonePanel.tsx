import { towerZones } from "@/data/tower";
export const zones = [...towerZones].reverse();
export const bounds = (i: number) =>
  i === 0 ? "выше 8000" : zones[i].floorStart + "–" + zones[i].floorEnd;
export default function ZonePanel({
  active,
  choose,
}: {
  active: number;
  choose: (i: number) => void;
}) {
  return (
    <aside className="panel" aria-label="Выбор зоны">
      <div className="plate">
        <i />
        Селектор зон
        <i />
      </div>
      {[
        "Верхние",
        "Средние",
        "Буферные",
        "Нижние",
        "Этажи жизни",
        "Глубинные",
      ].map((name, i) => (
        <button
          key={name}
          aria-pressed={i === active}
          onClick={() => choose(i)}
        >
          <b>0{6 - i}</b>
          <span>
            {name}
            <small>{bounds(i)}</small>
          </span>
          <em />
        </button>
      ))}
      <div className="plate">
        <i />
        ЦТУ　/　01
        <i />
      </div>
    </aside>
  );
}
