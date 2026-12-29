"use client";
import { useFragment } from "@/lib/useFragment";
export default function DossierTabs({
  items,
}: {
  items: { id: string; title: string; body: React.ReactNode }[];
}) {
  const fragment = useFragment();
  const current = items.find((x) => x.id === fragment) ?? items[0];
  return (
    <>
      <div className="fileTabs">
        {items.map((x) => (
          <a
            key={x.id}
            aria-current={x === current ? "page" : undefined}
            href={"#" + x.id}
          >
            {x.title}
          </a>
        ))}
      </div>
      <div className="fileBody" key={current.id}>
        {current.body}
      </div>
    </>
  );
}
