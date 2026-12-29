import { useState } from "react";
export type Options = Record<string, string>;
export function useFilters() {
  const [values, set] = useState<Record<string, string>>({});
  const bind = (key: string) => ({
    value: values[key] ?? "",
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      set({ ...values, [key]: e.target.value }),
  });
  const select = (key: string, title: string, options: Options) => (
    <select
      aria-label={title}
      title={options[values[key]] ?? title}
      {...bind(key)}
    >
      <option value="">{title}</option>
      {Object.entries(options).map(([v, label]) => (
        <option key={v} value={v}>
          {label}
        </option>
      ))}
    </select>
  );
  const input = (title = "Поиск по названию…") => (
    <input
      type="search"
      aria-label={title}
      placeholder={title}
      {...bind("query")}
    />
  );
  return { values, input, select, reset: () => set({}) };
}
export default function FilterBar({
  children,
  count,
  total,
  reset,
}: {
  children: React.ReactNode;
  count: number;
  total: number;
  reset: () => void;
}) {
  return (
    <>
      <div className="controls">
        {children}
        <button onClick={reset}>Сбросить ↺</button>
        <small aria-live="polite">
          Найдено　{count} из {total}
        </small>
      </div>
      {count === 0 && <p>Совпадений нет. Измените условия поиска.</p>}
    </>
  );
}
export function Switches({
  items,
  active,
  onChange,
}: {
  items: string[];
  active: number;
  onChange: (index: number) => void;
}) {
  return (
    <div className="bar">
      {items.map((item, i) => (
        <button
          key={item}
          aria-pressed={i === active}
          onClick={() => onChange(i)}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
