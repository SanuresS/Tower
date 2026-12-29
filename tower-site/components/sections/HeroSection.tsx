import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="threshold">
      <div className="dust" aria-hidden>
        {Array.from({ length: 34 }, (_, i) => (
          <i
            key={i}
            style={{
              left: ((i * 37) % 100) + "%",
              animationDuration: 19 + (i % 13) + "s",
              animationDelay: -((i * 7) % 25) + "s",
            }}
          />
        ))}
      </div>
      <small>Постапокалиптическая мегаструктура</small>
      <h1 data-text="Вавилонская Башня">Вавилонская Башня</h1>
      <p>
        Над Башней парит неподвижное тело.
        <br />
        Исходящее от него Поле люди называют Голосом Бога.
      </p>
      <em>Кто зовёт их наверх?</em>
      <div>
        <Link href="/lore">Исследовать лор</Link>
        <Link href="/tower">Архитектура Башни</Link>
        <Link href="/bestiary">Существа</Link>
        <Link href="/factions">Фракции</Link>
      </div>
    </section>
  );
}
