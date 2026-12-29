import PageContainer from "@/components/layout/PageContainer";
import Records from "@/components/ui/Records";
import economy from "@/data/economy.json";

export default function Economy() {
  return <PageContainer title="Экономика и связь" subtitle="Нижние этажи · торговля на Стыке">
    <article className="reference">
      <h2>Курсы обмена</h2>
      <p>Выберите валюту в верхней строке. В её столбце указано, сколько единиц других валют дают за одну. Например, за один Серебряный Ганталь дают примерно четыре Тетарта.</p>
      <Records blocks={economy.rates}/>
      <h2>Деньги нижних этажей</h2>
      {economy.coins.map(coin => <details key={coin.name}>
        <summary>{coin.name}</summary><Records blocks={coin.fields}/>
      </details>)}
      <h2>Радиосвязь и торговля</h2>
      <Records blocks={economy.intro}/>
    </article>
  </PageContainer>;
}
