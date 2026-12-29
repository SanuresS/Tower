import { Scale, Metric, Beliefs } from "./Indicators";
import { religionLabels, type Religion } from "@/data/types";

type Table = { head: string[]; rows: string[][] };
export type Block = { text: string; id?: string } | Table;

function Cell({ text, column }: { text: string; column: string }) {
  const rating = text.match(/^([0-5])\/5$/);
  if (rating)
    return (
      <Scale
        label={column}
        value={Number(rating[1])}
        color={
          column === "Оружие"
            ? "#ff927a"
            : column === "Организация"
              ? "#c5a1f7"
              : "#81c9fa"
        }
      />
    );
  if (column.endsWith(", %") && /^\d+$/.test(text)) {
    const index = column.startsWith("Религиозность")
      ? 0
      : column.startsWith("Стабильность")
        ? 1
        : 2;
    return <Metric n={Number(text)} index={index} />;
  }
  if (column === "Убеждения") {
    const entries = text.split("\n");
    const shares = entries.flatMap((line) => {
      const match = line.match(/^(.+?)\s+(\d+)\s*%$/);
      const religion = (Object.keys(religionLabels) as Religion[]).find(
        (k) => religionLabels[k] === match?.[1],
      );
      return match && religion ? [{ religion, percent: Number(match[2]) }] : [];
    });
    if (entries.length === shares.length) return <Beliefs shares={shares} />;
  }
  return <span className="lines">{text}</span>;
}
function DataTable({ block }: { block: Table }) {
  const wide = block.head.length > 2;
  return (
    <div className="overflow-auto" tabIndex={0}>
      <table className={wide ? "visualTable" : "pairTable"}>
        <thead>
          <tr>
            {block.head.map((cell, j) => (
              <th scope="col" key={j}>
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map((row, j) => (
            <tr key={j}>
              {row.map((cell, k) =>
                k === 0 ? (
                  <th scope="row" key={k} className="lines">
                    {cell}
                  </th>
                ) : (
                  <td key={k} data-label={block.head[k]}>
                    <Cell column={block.head[k]} text={cell} />
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default function Records({ blocks }: { blocks: Block[] }) {
  return (
    <div className="records">
      {blocks.map((block, i) =>
        "text" in block ? (
          <p key={i} id={block.id}>
            {block.text}
          </p>
        ) : (
          <DataTable key={i} block={block} />
        ),
      )}
    </div>
  );
}
