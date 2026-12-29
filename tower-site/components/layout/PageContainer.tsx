import { pages, num } from "@/lib/navigation";
export default function PageContainer({
  page,
  subtitle,
  art,
  children,
}: {
  page: number;
  subtitle: string;
  art?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={"page" + page}>
      <div
        className="head"
        style={{ "--art": "url(/pictures/" + art + ")" } as React.CSSProperties}
      >
        {page >= 5 && <div className={page === 6 ? "art money" : "art"} />}
        <small>Вавилонская Башня　/　{num(page)}</small>
        <h1>{page === 1 ? "Лор мира" : pages[page][1]}</h1>
        <p>{subtitle}</p>
      </div>
      {children}
    </div>
  );
}
