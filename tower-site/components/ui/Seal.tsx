import { factions } from "@/data/factions";
export default function Seal({ id }: { id: string }) {
  const k = factions.findIndex((f) => f.id === id),
    n = 3 + (k % 6);
  return (
    <svg
      className="seal"
      aria-hidden
      viewBox="-50 -50 100 100"
      fill="none"
      stroke="currentColor"
    >
      <circle r="45" strokeDasharray="1 3" strokeWidth="4" />
      <circle r="39" />
      {Array.from({ length: n }, (_, i) => (
        <path
          key={i}
          transform={`rotate(${(i * 360) / n})`}
          d={`M0 -34L${(k % 3) * 5 + 5} -15L0 -6L-5 -14Z`}
          strokeWidth="2"
          fill="currentColor"
          fillOpacity=".26"
        />
      ))}
      <circle r="4" fill="currentColor" />
    </svg>
  );
}
