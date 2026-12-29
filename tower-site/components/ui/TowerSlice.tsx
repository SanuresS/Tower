import { TOTAL_FLOORS, towerZones, babylonParts } from "@/data/tower";
const y = (floor: number) => 400 - (floor / TOTAL_FLOORS) * 370;
export default function TowerSlice({ active }: { active?: string }) {
  const zone = towerZones.find((x) => x.id === active);
  return (
    <svg
      className="blueprint"
      role="img"
      aria-label="Разрез трёх Вавилонов. Ширина условна. Высота от основания до проектного 12 000-го этажа."
      viewBox="0 0 490 428"
    >
      {babylonParts.map((x, i) => {
        const b = x.widthBottom,
          t = x.widthTop,
          h = y(x.floorStart),
          k = y(x.floorEnd);
        return (
          <path
            key={x.id}
            d={`M${210 - b} ${h} L${210 - t} ${k} H${210 + t} L${210 + b} ${h}Z`}
            stroke={["#838e91", "#b5c2c1", "#89b4ba", "#c59b71"][i]}
            fill={["transparent", "#243033", "#1a292b", "#302b26"][i]}
            strokeDasharray={i === 0 ? "5 5" : undefined}
          />
        );
      })}
      {Array.from({ length: 61 }, (_, i) => (
        <path
          key={i}
          d={`M20 ${y(i * 200)}h380`}
          stroke="#b6cecd"
          opacity={i % 5 === 0 ? 0.14 : 0.05}
        />
      ))}
      {zone && (
        <rect
          x={15}
          width={389}
          y={y(zone.floorEnd)}
          height={y(zone.floorStart) - y(zone.floorEnd)}
          fill="#ffad5133"
          stroke="#ffab57"
        />
      )}
      {[12000, 10000, 8000, 5100, 5000, 2200, 1700, 0].map((n) => {
        const h = y(n),
          l =
            h +
            (n === 5100
              ? -10
              : n === 5000
                ? 10
                : n === 2200
                  ? -5
                  : n === 1700
                    ? 5
                    : 0);
        return (
          <g key={n}>
            <path
              d={`M16 ${h}H385L405 ${l}H414`}
              stroke="#96a5a9"
              strokeDasharray="3 4"
              fill="none"
            />
            <text
              x="420"
              y={l + 5}
              fill={
                zone && [zone.floorEnd, zone.floorStart].includes(n)
                  ? "#ffae60"
                  : "#bfccc9"
              }
            >
              {n}
            </text>
          </g>
        );
      })}
      {["Недостроено", "Вавилон-3", "Вавилон-2", "Вавилон-1"].map((n, i) => (
        <text
          key={n}
          x="210"
          y={[66, 127, 202, 294][i]}
          textAnchor="middle"
          fill="#efe9da"
        >
          {n}
        </text>
      ))}
    </svg>
  );
}
