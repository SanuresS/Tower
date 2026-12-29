type Block = { text: string; id?: string } | { head: string[]; rows: string[][] };

export default function Records({ blocks }: { blocks: Block[] }) {
  return <div className="records">
    {blocks.map((block, i) => "text" in block
      ? <p key={i} id={block.id}>{block.text}</p>
      : <div key={i} className="overflow-auto" tabIndex={0}>
          <table>
            <thead><tr>{block.head.map((cell,j) => <th scope="col" key={j}>{cell}</th>)}</tr></thead>
            <tbody>{block.rows.map((row,j) => <tr key={j}>
              {row.map((cell,k) => k === 0 ? <th scope="row" key={k}>{cell}</th> : <td key={k}>{cell}</td>)}
            </tr>)}</tbody>
          </table>
        </div>)}
  </div>;
}
