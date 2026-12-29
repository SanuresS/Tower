"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import dynamic from "next/dynamic";
import { pages } from "@/lib/navigation";
const Search = dynamic(() => import("./Search"), { ssr: false });
export default function Header() {
  const path = usePathname();
  const [menu, setMenu] = useState(false),
    [search, setSearch] = useState(false);
  return (
    <header
      className={menu ? "show" : ""}
      onKeyDown={(e) => {
        if (e.key === "Escape") setMenu(false);
      }}
    >
      <nav id="nav" aria-label="Разделы">
        {pages.map(([url, name]) => {
          const current =
            path === url ||
            (url === "/factions" && path.startsWith("/archive/"));
          return (
            <Link
              key={url}
              href={url}
              className={current ? "active" : ""}
              aria-current={current ? "page" : undefined}
              onClick={() => setMenu(false)}
            >
              {name}
            </Link>
          );
        })}
      </nav>
      <button
        className="menu"
        aria-controls="nav"
        aria-expanded={menu}
        onClick={() => setMenu(!menu)}
      >
        Меню {menu ? "×" : "☰"}
      </button>
      <button
        className="search"
        onClick={() => {
          setMenu(false);
          setSearch(true);
        }}
      >
        <svg
          width="17"
          height="17"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          aria-hidden
        >
          <circle cx="8" cy="8" r="6" />
          <path d="M12 12l6 6" />
        </svg>
        Поиск
      </button>
      {search && <Search close={() => setSearch(false)} />}
    </header>
  );
}
