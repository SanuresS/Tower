"use client";
import { useState } from "react";
import economy from "@/data/economy.json";
const rates = economy.rates[0];
const format = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 6 });
export default function Rates() {
  const [column, set] = useState(2);
  const [amount, change] = useState("1");
  const unit = Number(amount.replace(",", "."));
  const valid = Number.isFinite(unit) && unit > 0 && unit <= 1000000;
  if (!rates.head || !rates.rows) return null;
  const currency = rates.head[column];
  return (
    <>
      <p>
        Выберите валюту в заголовке таблицы. Подсветка покажет, сколько за неё
        дают на Стыке.
      </p>
      <div className="conversion">
        <label>
          Сумма{" "}
          <input
            inputMode="decimal"
            value={amount}
            maxLength={14}
            onChange={(e) => change(e.target.value)}
            aria-invalid={!valid}
          />
        </label>
        <span aria-live="polite">
          {valid ? currency : "Введите число больше нуля до 1 000 000"}
        </span>
      </div>
      <div className="scroll">
        <table className="exchange">
          <thead>
            <tr>
              {rates.head.map((h, i) => (
                <th key={h} scope="col">
                  {i === 0 ? (
                    "Получаете"
                  ) : (
                    <button onClick={() => set(i)} aria-pressed={i === column}>
                      {i === column ? "✓ " : ""}
                      {h}
                    </button>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rates.rows.map((row) => (
              <tr key={row[0]}>
                {row.map((s, i) =>
                  i === 0 ? (
                    <th scope="row" key={i}>
                      {s}
                    </th>
                  ) : (
                    <td key={i} className={column === i ? "picked" : ""}>
                      {!valid
                        ? "—"
                        : unit === 1
                          ? s
                          : format.format(Number(s.replace(",", ".")) * unit)}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="hint">
        Каждый столбец рассчитан для указанной суммы в валюте заголовка. Курсы
        приблизительные и зависят от места, обстоятельств и менялы.
      </p>
    </>
  );
}
