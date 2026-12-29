import Link from "next/link";
import { pages } from "@/lib/navigation";
import HeroSection from "@/components/sections/HeroSection";
import LorePreview from "@/components/sections/LorePreview";
import TowerPreview from "@/components/sections/TowerPreview";

export default function Home() {
  return (
    <>
      <HeroSection />
      <div className="directory">
        {pages.slice(1).map(([url, name], i) => (
          <Link key={url} href={url}>
            {name}
            <small>
              {
                [
                  "34 события",
                  "27 секций",
                  "38 записей",
                  "20 статей",
                  "53 поселения",
                  "9 валют",
                ][i]
              }
            </small>
          </Link>
        ))}
      </div>
      <section className="reference px-5 py-10">
        <h2>Мир игры</h2>
        <p>
          Спустя сотни лет после катастрофы вы исследуете Башню от первого лица.
          Коридоры, вентиляция и метро меняются при генерации мира. Каждое
          поселение встречается один раз.
        </p>
        <p className="mt-4">
          Общины говорят на разных вариантах аккадского языка. Чтобы
          договориться с жителями или стать частью общества, придётся изучать их
          речь. А чтобы понять прошлое Башни — сопоставлять то, что рассказывают
          по разные стороны её стен.
        </p>
      </section>
      <div className="groups">
        <LorePreview />
        <TowerPreview />
      </div>
    </>
  );
}
