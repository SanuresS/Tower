import type { Religion } from "./types";

export type CityZone = "lower" | "middle" | "special";

export type CitySize = "hive" | "large" | "city" | "small" | "outpost";

export type CitySpecialization =
  | "none"
  | "capital"
  | "fortress"
  | "bastion"
  | "trade"
  | "resource"
  | "industrial";

export interface City {
  estimated?: boolean;
  id: string;
  name: string;
  zone: CityZone;
  size: CitySize;
  specialization: CitySpecialization[];
  factionId: string;
  factionName: string;
  population?: string;
  religion: Religion;
  religions: { religion: Religion; percent: number }[];
  religiosity: number;
  powerStability: number;
  crimeLevel: number;
  description: string;
  color: string;
  image?: string;
}

/* ─── Labels ─── */

export const cityZoneLabels: Record<CityZone, string> = {
  lower: "Нижние этажи",
  middle: "Средние этажи",
  special: "Особые этажи",
};

export const cityZoneColors: Record<CityZone, string> = {
  lower: "#b8860b",
  middle: "#94a3b8",
  special: "#22c55e",
};

export const citySizeLabels: Record<CitySize, string> = {
  hive: "Город-Улей",
  large: "Крупный город",
  city: "Город",
  small: "Небольшой город",
  outpost: "Форпост",
};

export const citySpecializationLabels: Record<CitySpecialization, string> = {
  none: "Не указана",
  capital: "Столица",
  fortress: "Город-Крепость",
  bastion: "Бастион",
  trade: "Торговый город",
  resource: "Сырьевой город",
  industrial: "Производственный город",
};

export const cityFactionLabels: Record<string, string> = {
  zubakkar: "Клан «Зубаккар»",
  gantal: "Клан «Ганталь»",
  barzakh: "Клан «Барзах»",
  lamashtu: "Клан «Ламашту»",
  askari: "Клан «Аскари»",
  coalition: "Коалиция",
  witnesses: "Свидетели Эха",
  military: "ЕВА",
  librarians: "Орден Библиотекарей",
  "silent-brotherhood": "Молчальники",
  "dawn-colony": "Колония «Рассвет»",
  "forest-people": "Лесные жители",
  independent: "Независимые",
};

export const cityFactionColors: Record<string, string> = {
  zubakkar: "#dc2626",
  gantal: "#b8860b",
  barzakh: "#0ea5e9",
  lamashtu: "#a855f7",
  askari: "#22c55e",
  coalition: "#b8860b",
  witnesses: "#a855f7",
  military: "#737373",
  librarians: "#94a3b8",
  "silent-brotherhood": "#94a3b8",
  "dawn-colony": "#94a3b8",
  "forest-people": "#22c55e",
  independent: "#6b7280",
};

export const cityFactionIds: string[] = [
  "zubakkar",
  "gantal",
  "barzakh",
  "lamashtu",
  "askari",
  "coalition",
  "witnesses",
  "military",
  "librarians",
  "silent-brotherhood",
  "dawn-colony",
  "forest-people",
  "independent",
];

/* ─── Data ─── */

export const cities: City[] = [
  {
    "id": "ekal-sharri",
    "name": "Экал-Шарри",
    "zone": "lower",
    "size": "large",
    "specialization": [
      "capital"
    ],
    "factionId": "zubakkar",
    "factionName": "Клан «Зубаккар»",
    "description": "Столица Крупный Город Экал-Шарри («Дворец Царя»), перестроенная Секция бывшего административно-складского комплекса, включающая жилые кварталы, арсенал, рынок и мастерские. Здесь живут многие рабовладельцы и влиятельные люди клана. В городе расположен Колизей, в котором Шаррум устраивает битвы Гладиаторов-рабов. Имеет 3 колонии:",
    "religion": "rishtu",
    "religions": [
      {
        "religion": "rishtu",
        "percent": 70
      },
      {
        "religion": "ezibtu",
        "percent": 15
      },
      {
        "religion": "yehudimism",
        "percent": 10
      },
      {
        "religion": "atheism",
        "percent": 5
      }
    ],
    "religiosity": 95,
    "powerStability": 92,
    "crimeLevel": 15,
    "color": "#b8860b",
    "population": "большое"
  },
  {
    "id": "bit-nagi",
    "name": "Бит-Наги",
    "zone": "lower",
    "size": "city",
    "specialization": [
      "industrial"
    ],
    "factionId": "zubakkar",
    "factionName": "Клан «Зубаккар»",
    "description": "Производственный город Бит-Наги («Дом Покорённых») – бывшая жилая секция, где после апокалипсиса сохранилась изолированная община выживших. При Шаррум-кин I, «Молот», внуке Зубайра, первом великом завоевателе династии, Зубаккар, испытывая нехватку рабочих рук, не стал уничтожать или крышевать эту общину, а полностью подчинил её, обратив жителей в наследственных рабов клана.\n\nСейчас это мрачное поселение-мастерская, где рабы трудятся на ткацких станках, в кузницах и на сортировке металлолома. Управляется надсмотрщиками из клана.",
    "religion": "rishtu",
    "religions": [
      {
        "religion": "rishtu",
        "percent": 75
      },
      {
        "religion": "ezibtu",
        "percent": 15
      },
      {
        "religion": "yehudimism",
        "percent": 5
      },
      {
        "religion": "atheism",
        "percent": 5
      }
    ],
    "religiosity": 80,
    "powerStability": 88,
    "crimeLevel": 40,
    "color": "#b8860b"
  },
  {
    "id": "kar-ashshur",
    "name": "Кар-Ашшур",
    "zone": "lower",
    "size": "city",
    "specialization": [
      "resource"
    ],
    "factionId": "zubakkar",
    "factionName": "Клан «Зубаккар»",
    "description": "Сырьевой город Кар-Ашшур («Крепость Ашшура») – расположенный рядом с единственной подконтрольной клану гидропонной фермой, построенной после апокалипсиса местными умельцами. Здесь живут земледельцы и охрана, обеспечивающая бесперебойную работу фермы. Фактически является частью клана, но формально считается «союзной общиной». Плотники Зубаккара, используя знания из старых руководств, смогли восстановить освещение от резервного генератора и наладить цикл выращивания неприхотливых культур.\n\nЭто дало клану собственный источник пищи, пусть и скромный, что значительно усилило его позиции. Ферма управляется советом старейшин-земледельцев, которые отдают клану 75% урожая в обмен на защиту, поставку семян и ремонт оборудования. Город был основан в период правления Ашшур-данинанни I, «Примиритель» после Безумной Войны на деньги разграбленного Стыка.",
    "religion": "rishtu",
    "religions": [
      {
        "religion": "rishtu",
        "percent": 70
      },
      {
        "religion": "ezibtu",
        "percent": 15
      },
      {
        "religion": "yehudimism",
        "percent": 10
      },
      {
        "religion": "atheism",
        "percent": 5
      }
    ],
    "religiosity": 75,
    "powerStability": 85,
    "crimeLevel": 20,
    "color": "#b8860b"
  },
  {
    "id": "zhelezny-ustup",
    "name": "Рудник «Железный Уступ»",
    "zone": "lower",
    "size": "city",
    "specialization": [
      "resource"
    ],
    "factionId": "zubakkar",
    "factionName": "Клан «Зубаккар»",
    "description": "Сырьевой город Рудник «Железный Уступ» - шахтёров (собирателей металла) и плавильщиков, добывающих разные металлы, а в частности экзотический «чёрный металл» из развалин старых конструкций. 80% добытого металла поступает в казну клана; остальное община может продавать самостоятельно, но только с разрешения Зубаккара. Взамен – полная военная защита, поставки еды и инструментов, а также монопольное право клана на изготовление оружия из Чёрного Металла (шахтёрам запрещено ковать клинки и «зубья»)",
    "religion": "rishtu",
    "religions": [
      {
        "religion": "rishtu",
        "percent": 70
      },
      {
        "religion": "ezibtu",
        "percent": 15
      },
      {
        "religion": "yehudimism",
        "percent": 10
      },
      {
        "religion": "atheism",
        "percent": 5
      }
    ],
    "religiosity": 70,
    "powerStability": 82,
    "crimeLevel": 35,
    "color": "#b8860b"
  },
  {
    "id": "rektar",
    "name": "Ректар",
    "zone": "lower",
    "size": "small",
    "specialization": [
      "none"
    ],
    "factionId": "zubakkar",
    "factionName": "Клан «Зубаккар»",
    "description": "Ректар. Небольшой Город. Религиозный Центр “Ришту Ша-ЦСУ”. Община сформировалась беглыми Плотниками, отказавшимися почитать культ ЦСУ и имеющих более прагматичный подход к технологиям. Шаррум Мардук-закир-шуми, «Железный», недовольный положением основной религии и желанием обосновать власть над рабами, решил воспользоваться этой общиной, подчинив её себе, просто поддержав местные устои, распространив их на весь клан.\n\nУсловия: 30% изготовленных изделий и приоритетное выполнение заказов клана по фиксированной низкой цене. Шаррум же объявлен главой конфессии.",
    "religion": "rishtu",
    "religions": [
      {
        "religion": "rishtu",
        "percent": 90
      },
      {
        "religion": "ezibtu",
        "percent": 8
      },
      {
        "religion": "yehudimism",
        "percent": 2
      }
    ],
    "religiosity": 98,
    "powerStability": 90,
    "crimeLevel": 10,
    "color": "#b8860b"
  },
  {
    "id": "zubakkar-niti",
    "name": "«Нити Арахны»",
    "zone": "lower",
    "size": "small",
    "specialization": [
      "industrial"
    ],
    "factionId": "zubakkar",
    "factionName": "Клан «Зубаккар»",
    "description": "Поселение ткачей «Нити Арахны». Небольшой производственный город, специализирующийся на производстве тканей из волокон мутировавших растений и шерсти одомашненных крыс. Условия: 25% продукции и приоритетное право закупки для клана. Взамен – защита и доступ к продовольствию с фермы.",
    "religion": "rishtu",
    "religions": [
      {
        "religion": "rishtu",
        "percent": 70
      },
      {
        "religion": "ezibtu",
        "percent": 15
      },
      {
        "religion": "yehudimism",
        "percent": 10
      },
      {
        "religion": "atheism",
        "percent": 5
      }
    ],
    "religiosity": 75,
    "powerStability": 80,
    "crimeLevel": 25,
    "color": "#b8860b"
  },
  {
    "id": "zubakkar-tri-semi",
    "name": "«Три Семьи»",
    "zone": "lower",
    "size": "small",
    "specialization": [
      "none"
    ],
    "factionId": "zubakkar",
    "factionName": "Клан «Зубаккар»",
    "description": "Община «Три Семьи». Небольшой город. Поселение состоит из трёх разросшихся родов, живущих в бывших жилых отсеках. Занимаются собирательством, примитивным ремеслом и меновой торговлей с проходящими караванами. Условия крышевания: ежемесячная дань в виде разнообразных припасов жизнедеятельности, обязательство предоставлять ночлег и провиант отрядам Длани Шаррума во время рейдов, обязательство продавать каждого второго ребёнка достигшего 15 лет из каждой семьи в Рабство клану.\n\nВзамен – защита от банд и мутантов, а также право торговать на окраине Экал-Шарри без дополнительных пошлин.",
    "religion": "rishtu",
    "religions": [
      {
        "religion": "rishtu",
        "percent": 75
      },
      {
        "religion": "ezibtu",
        "percent": 10
      },
      {
        "religion": "yehudimism",
        "percent": 10
      },
      {
        "religion": "atheism",
        "percent": 5
      }
    ],
    "religiosity": 80,
    "powerStability": 70,
    "crimeLevel": 35,
    "color": "#b8860b"
  },
  {
    "id": "dur-nun",
    "name": "Дур-Нун",
    "zone": "lower",
    "size": "hive",
    "specialization": [
      "capital",
      "fortress"
    ],
    "factionId": "gantal",
    "factionName": "Клан «Ганталь»",
    "description": "Столица, Город-Улей и одновременно Город-Крепость Дур-Нун («Крепость Владыки»), бывший многоуровневый военный склад и ремонтное депо, перестроенное в мощный огромный укреплённый город. Включает жилые блоки, оружейные мастерские, рынок и резервуары с водой. В отличии от многих Городов-Ульев, этот город хорошо организован и большая часть населения живёт в достойных условиях.\n\nИмеет 2 колонии:",
    "religion": "ezibtu",
    "religions": [
      {
        "religion": "ezibtu",
        "percent": 65
      },
      {
        "religion": "rishtu",
        "percent": 15
      },
      {
        "religion": "yehudimism",
        "percent": 10
      },
      {
        "religion": "atheism",
        "percent": 10
      }
    ],
    "religiosity": 65,
    "powerStability": 90,
    "crimeLevel": 30,
    "color": "#b8860b",
    "population": "большое"
  },
  {
    "id": "bit-kuri",
    "name": "Бит-Кури",
    "zone": "lower",
    "size": "city",
    "specialization": [
      "industrial"
    ],
    "factionId": "gantal",
    "factionName": "Клан «Ганталь»",
    "description": "Производственный Город Бит-Кури («Дымный Дом») – промышленный пригород Дур-Нуна у геотермального разлома, где сосредоточены коптильни, плавильни и кузницы",
    "religion": "ezibtu",
    "religions": [
      {
        "religion": "ezibtu",
        "percent": 70
      },
      {
        "religion": "rishtu",
        "percent": 10
      },
      {
        "religion": "yehudimism",
        "percent": 10
      },
      {
        "religion": "atheism",
        "percent": 10
      }
    ],
    "religiosity": 50,
    "powerStability": 80,
    "crimeLevel": 45,
    "color": "#b8860b"
  },
  {
    "id": "kar-apla",
    "name": "Кар-Апла",
    "zone": "lower",
    "size": "small",
    "specialization": [
      "none"
    ],
    "factionId": "gantal",
    "factionName": "Клан «Ганталь»",
    "description": "Небольшой город Кар-Апла («Крепость Наследника») – небольшая развивающаяся колония без конкретной специализации.",
    "religion": "ezibtu",
    "religions": [
      {
        "religion": "ezibtu",
        "percent": 70
      },
      {
        "religion": "rishtu",
        "percent": 10
      },
      {
        "religion": "yehudimism",
        "percent": 10
      },
      {
        "religion": "atheism",
        "percent": 10
      }
    ],
    "religiosity": 45,
    "powerStability": 75,
    "crimeLevel": 35,
    "color": "#b8860b"
  },
  {
    "id": "gantal-fishing",
    "name": "Рыбацкий посёлок у Океана",
    "zone": "lower",
    "size": "small",
    "specialization": [
      "resource"
    ],
    "factionId": "gantal",
    "factionName": "Клан «Ганталь»",
    "description": "Рыбацкий посёлок у Океана. Небольшой сырьевой город, это одно из немногих мирных стабильных сообществ нижних этажей, чьё существование не сводится к бесконечной войне за ресурсы. Их жизнь целиком зависит от Океана. Весь их промысел сводится к ловле совершенно разных мутировавших рыб, обитающих в океане, также они собирают съедобные водоросли (побочный продукт старых систем биофильтрации).\n\nИногда рыбалка превращается в настоящую охоту за крупными и опасными рыбами. Их Город выглядит как прибрежные секции жилых и технических помещений, примыкающие к большой верхней дыре в гигантском резервуаре «Океан». Их поселения — это лабиринты из частично затопленных коридоров, плавучих платформ из обломков и герметичных куполов, выстроенных на верхних ярусах прибрежных секций.\n\nРыбаки разделены на кланы лодочников, каждый из которых владеет своей флотилией утлых судёнышек, сшитых из пластика и высушенных внутренностей крупных рыб. Само общество очень мирное, поэтому ранее они постоянно подвергались грабежам со стороны различных кланов и банд, грабители никогда не трогали рыболовов, всегда унося за собой только пойманную  жителями еду, ведь знали, что только Рыбаки могут ловить рыбу в Океане в большом количестве.\n\nВ какой-то момент клан Ганталь пришёл в город рыбаков, навязав им своё “Крышевание”, с чем, в общем-то рыбаки, уставшие от постоянных набегов, быстро согласились. С тех пор рыбаков никто не грабил, а все попытки проваливались, клан Ганталь в свою очередь брал фиксированную плату за защиту в виде килограммов Рыбы (30% от улова), а также оставлял за собой право покупать Рыбу по сниженной Цене у Рыбаков.\n\nТорговцев из других кланов, Гантал” в город не пускает, но даёт возможность проходить остальным, взымая пошлину за проход. Таким образом, Ганталь наладил поставки еды между своими поселениями и получил почти монополию на продажу рыбы на Торжище.",
    "religion": "ezibtu",
    "religions": [
      {
        "religion": "ezibtu",
        "percent": 60
      },
      {
        "religion": "yehudimism",
        "percent": 15
      },
      {
        "religion": "atheism",
        "percent": 15
      },
      {
        "religion": "rishtu",
        "percent": 10
      }
    ],
    "religiosity": 45,
    "powerStability": 75,
    "crimeLevel": 20,
    "color": "#b8860b"
  },
  {
    "id": "gantal-cherny-gorn",
    "name": "«Чёрный Горн»",
    "zone": "lower",
    "size": "small",
    "specialization": [
      "resource"
    ],
    "factionId": "gantal",
    "factionName": "Клан «Ганталь»",
    "description": "Поселение углежогов и металлургов «Чёрный Горн». Небольшое сырьевой город. Добывают горючий сланец, выплавляют металл из руды, найденной в старых конструкциях. Условия: 20% продукции, выкуп 70% продукции кланом по фиксированной цене и обязательство выполнять заказы клана по себестоимости. Взамен – защита, поставки еды и доступ к оружейным мастерским.",
    "religion": "ezibtu",
    "religions": [
      {
        "religion": "ezibtu",
        "percent": 65
      },
      {
        "religion": "rishtu",
        "percent": 15
      },
      {
        "religion": "yehudimism",
        "percent": 10
      },
      {
        "religion": "atheism",
        "percent": 10
      }
    ],
    "religiosity": 50,
    "powerStability": 80,
    "crimeLevel": 30,
    "color": "#b8860b"
  },
  {
    "id": "gantal-kuznya-kura",
    "name": "«Кузня Кура»",
    "zone": "lower",
    "size": "small",
    "specialization": [
      "industrial"
    ],
    "factionId": "gantal",
    "factionName": "Клан «Ганталь»",
    "description": "Мастерская «Кузня Кура». Небольшой производственный Город. Община ремесленников-оружейников, потомков старых Плотников, специализирующихся на изготовлении и ремонте холодного оружия, пневматики и простейших огнестрелов. Условия: ежемесячная дань изделиями и первоочередной ремонт снаряжения клана. Взамен – полная защита, сырьё и стабильный рынок сбыта.\n\nПоселение перешло в распоряжения Ганталя после победы в “Пятилетней Войне” с Зубаккаром. Здесь также распространён Ришту Ша-ЦСУ, только без признания Шаррума религиозным лидером, вместо него, такую роль несёт в себе местный Уммианум.",
    "religion": "rishtu",
    "religions": [
      {
        "religion": "rishtu",
        "percent": 50
      },
      {
        "religion": "ezibtu",
        "percent": 30
      },
      {
        "religion": "yehudimism",
        "percent": 10
      },
      {
        "religion": "atheism",
        "percent": 10
      }
    ],
    "religiosity": 65,
    "powerStability": 75,
    "crimeLevel": 25,
    "color": "#b8860b"
  },
  {
    "id": "gantal-perekrestok",
    "name": "Торговая фактория «Перекрёсток»",
    "zone": "lower",
    "size": "small",
    "specialization": [
      "trade"
    ],
    "factionId": "gantal",
    "factionName": "Клан «Ганталь»",
    "description": "Торговая фактория «Перекрёсток». Небольшой Торговый Город. Небольшое поселение на стыке двух старых транспортных веток, служащее перевалочным пунктом для караванов. Фактически управляется ставленниками Ганталя, которые взимают плату за проход и стоянку, делясь частью доходов с кланом. Взамен клан обеспечивает безопасность самой фактории и прилегающих путей.\n\nТорговая фактория начала крышеваться после победы Ганталя в “Безумной Войне” с Барзахом.",
    "religion": "yehudimism",
    "religions": [
      {
        "religion": "yehudimism",
        "percent": 33
      },
      {
        "religion": "ezibtu",
        "percent": 28
      },
      {
        "religion": "atheism",
        "percent": 22
      },
      {
        "religion": "rishtu",
        "percent": 17
      }
    ],
    "religiosity": 15,
    "powerStability": 65,
    "crimeLevel": 40,
    "color": "#b8860b"
  },
  {
    "id": "kal-barzakh",
    "name": "Кал-Барзах",
    "zone": "lower",
    "size": "large",
    "specialization": [
      "capital",
      "fortress"
    ],
    "factionId": "barzakh",
    "factionName": "Клан «Барзах»",
    "description": "Столица Крупный Город-Крепость Кал-Барзах («Крепость Преграды») – бывшая секция крупного логистического предприятия нижних этажей. До апокалипсиса люди здесь занимались перераспределением ресурсов, идущих с поверхности и производимых внутри Башни, поэтому к этой секции ведут множество транспортных и логистических узлов, в том числе и 2 линии ЛТУ.\n\nПосле катастрофы и после того, как ЦСУ успокоился это место стало естественным узким местом для людей идущих по нижним этажам, наиболее удобным и безопасным центром для передвижения, хоть и не единственным. Основатели клана превратили его в укреплённый пункт взимания платы за проход на всех путях, ведущих к городу. Они также часто контролируют сами пути, между подконтрольными поселениями и фортпостами.\n\nСегодня Кал-Барзах — это мрачная крепость, здесь производится вооружение, выращиваются крысы, есть свои ремесленники, есть тюрьмы с клетками для неплательщиков. В Кал-Барзах можно увидеть дворец Муршида, видно, что изначально богатый, сейчас он переживает не лучшие времена. Имеет 3 небольшие колонии на станциях и 5 небольших фортпостов.",
    "religion": "ezibtu",
    "religions": [
      {
        "religion": "ezibtu",
        "percent": 75
      },
      {
        "religion": "yehudimism",
        "percent": 10
      },
      {
        "religion": "atheism",
        "percent": 10
      },
      {
        "religion": "rishtu",
        "percent": 5
      }
    ],
    "religiosity": 60,
    "powerStability": 88,
    "crimeLevel": 25,
    "color": "#b8860b",
    "population": "среднее"
  },
  {
    "id": "tatatentan",
    "name": "Тататентан",
    "zone": "lower",
    "size": "city",
    "specialization": [
      "none"
    ],
    "factionId": "barzakh",
    "factionName": "Клан «Барзах»",
    "description": "Город Тататентан – поселение, располагающееся между Кал-Барзахом по линии ЛТУ и колонии Оусхэн-Ат. Здесь живут люди, работает собственная маленькая гидропонная ферма, многие люди обслуживающие проходящих по путям Барзаха живут здесь.",
    "religion": "ezibtu",
    "religions": [
      {
        "religion": "ezibtu",
        "percent": 75
      },
      {
        "religion": "yehudimism",
        "percent": 10
      },
      {
        "religion": "atheism",
        "percent": 10
      },
      {
        "religion": "rishtu",
        "percent": 5
      }
    ],
    "religiosity": 55,
    "powerStability": 80,
    "crimeLevel": 30,
    "color": "#b8860b"
  },
  {
    "id": "ouskhen-at",
    "name": "Оусхэн-Ат",
    "zone": "lower",
    "size": "small",
    "specialization": [
      "industrial"
    ],
    "factionId": "barzakh",
    "factionName": "Клан «Барзах»",
    "description": "Небольшой Производственный Город Оусхэн-Ат – поселение, располагающееся между колонией Тататентан и Ши-Масл по линии ЛТУ. Здесь также живут люди, в основном Плотники. Многие Плотники клана здесь занимаются производством особых ядов “Ададов” и противоядия к ним. Эти яды используются в стрелах и пулях Барзаха, а также по высокой цене продаются на Стыке.\n\nЗдесь также производится большое количество алкоголя. Это поселение является сосредоточением Плотников клана, здесь также расположена церковь Эзибту Ша-ЦСУ.",
    "religion": "ezibtu",
    "religions": [
      {
        "religion": "ezibtu",
        "percent": 80
      },
      {
        "religion": "yehudimism",
        "percent": 10
      },
      {
        "religion": "atheism",
        "percent": 5
      },
      {
        "religion": "rishtu",
        "percent": 5
      }
    ],
    "religiosity": 70,
    "powerStability": 85,
    "crimeLevel": 15,
    "color": "#b8860b"
  },
  {
    "id": "shi-masl",
    "name": "Ши-Масл",
    "zone": "lower",
    "size": "small",
    "specialization": [
      "bastion"
    ],
    "factionId": "barzakh",
    "factionName": "Клан «Барзах»",
    "description": "Бастион Ши-Масл – поселение, располагающееся недалеко от колонии Оусхэн-Ат дальше по ЛТУ и является концом безопасной и освещённой линии Барзаха от Кал-Барзаха до Ши-Масла. Дальше идут только фортпосты и дорога менее безопасная, хоть и контролируемая кланом. Оно находится недалеко от ЦТУ, поэтому оно было колонизировано недавно и постоянно подвергается набегам от Пауков-Канатоходцев.\n\nИх набеги быстро научились отбивать местные воины, многие из их даже охотятся на Пауков и за их скудным мясом.",
    "religion": "ezibtu",
    "religions": [
      {
        "religion": "ezibtu",
        "percent": 70
      },
      {
        "religion": "yehudimism",
        "percent": 15
      },
      {
        "religion": "atheism",
        "percent": 10
      },
      {
        "religion": "rishtu",
        "percent": 5
      }
    ],
    "religiosity": 50,
    "powerStability": 70,
    "crimeLevel": 35,
    "color": "#b8860b"
  },
  {
    "id": "barzakh-gniloi-ugol",
    "name": "«Гнилой Угол»",
    "zone": "lower",
    "size": "small",
    "specialization": [
      "resource"
    ],
    "factionId": "barzakh",
    "factionName": "Клан «Барзах»",
    "description": "Поселение собирателей «Гнилой Угол» — Небольшой Сырьевой Город, состоящий из группы семей, промышляющих сбором редких грибов, плесеней и техно-органики в заброшенных технических тоннелях. Они платят Барзаху дань редкими ингредиентами для ядов в частности, спорами Гнилостника, нужного для Ададов, а также служат проводниками по скрытым лазам.\n\nВзамен клан не облагает их пошлинами и защищает от конкурентов.",
    "religion": "ezibtu",
    "religions": [
      {
        "religion": "ezibtu",
        "percent": 70
      },
      {
        "religion": "yehudimism",
        "percent": 15
      },
      {
        "religion": "atheism",
        "percent": 10
      },
      {
        "religion": "rishtu",
        "percent": 5
      }
    ],
    "religiosity": 55,
    "powerStability": 70,
    "crimeLevel": 35,
    "color": "#b8860b"
  },
  {
    "id": "barzakh-tkachi",
    "name": "«Ткачи Тысячи Стежков»",
    "zone": "lower",
    "size": "small",
    "specialization": [
      "industrial"
    ],
    "factionId": "barzakh",
    "factionName": "Клан «Барзах»",
    "description": "«Ткачи Тысячи Стежков» — Небольшой Производственный Город, производящий ткани из крысиной шерсти и волокон мутантов, выращиваемых в загонах города. Условия: 40% продукции и куча мелких налогов, взамен клан почти полностью скупает их продукцию.",
    "religion": "ezibtu",
    "religions": [
      {
        "religion": "ezibtu",
        "percent": 75
      },
      {
        "religion": "yehudimism",
        "percent": 10
      },
      {
        "religion": "atheism",
        "percent": 10
      },
      {
        "religion": "rishtu",
        "percent": 5
      }
    ],
    "religiosity": 60,
    "powerStability": 75,
    "crimeLevel": 30,
    "color": "#b8860b"
  },
  {
    "id": "barzakh-gretaya-voda",
    "name": "«Гретая Вода»",
    "zone": "lower",
    "size": "small",
    "specialization": [
      "resource"
    ],
    "factionId": "barzakh",
    "factionName": "Клан «Барзах»",
    "description": "Община «Гретая Вода» — Небольшой Сырьевой Город, люди здесь живут у геотермальной трещины, собирая на продажу горячую воду, чистую воду и минерализованную воду. Условия: 40% продукции и куча мелких налогов, взамен клан почти полностью скупает их продукцию.",
    "religion": "ezibtu",
    "religions": [
      {
        "religion": "ezibtu",
        "percent": 70
      },
      {
        "religion": "yehudimism",
        "percent": 15
      },
      {
        "religion": "atheism",
        "percent": 10
      },
      {
        "religion": "rishtu",
        "percent": 5
      }
    ],
    "religiosity": 50,
    "powerStability": 75,
    "crimeLevel": 25,
    "color": "#b8860b"
  },
  {
    "id": "maru-ishtu",
    "name": "Мару-Ишту",
    "zone": "lower",
    "size": "hive",
    "specialization": [
      "capital"
    ],
    "factionId": "lamashtu",
    "factionName": "Клан «Ламашту»",
    "description": "Столица Город-Улей Ма́ру-Ишту («Горькое Гнездо») — циклопический конгломерат из нескольких соединённых между собой жилых и складских секций, представляющий собой гигантский город-улей. Это мрачный, грязный и чудовищно перенаселённый лабиринт, где воняет потом, гнилью и дешёвым жиром для светильников. В отличие от структурированных городов других кланов, Мару-Ишту выглядит как хаотичное нагромождение лачуг из мусора, натянутых тентов и перегороженных коридоров.\n\nЗдесь почти нет единой архитектуры, а улицы представляют собой узкие, кишащие людьми проходы. В центре улья, на пересечении главных «артерий», находится «Гнездилище» — укреплённая цитадель Совета Семей, единственное место в городе, которое выглядит более менее цивильно, оставшееся таковой от доапокалиптической эпохи. Здесь же расположены главный рынок, арена для «Игр Матери» и святилище Ламашту.",
    "religion": "lamashtu_cult",
    "religions": [
      {
        "religion": "lamashtu_cult",
        "percent": 85
      },
      {
        "religion": "ezibtu",
        "percent": 10
      },
      {
        "religion": "atheism",
        "percent": 3
      },
      {
        "religion": "yehudimism",
        "percent": 2
      }
    ],
    "religiosity": 85,
    "powerStability": 30,
    "crimeLevel": 80,
    "color": "#b8860b"
  },
  {
    "id": "in-nisu",
    "name": "Ин-Нису",
    "zone": "lower",
    "size": "hive",
    "specialization": [
      "none"
    ],
    "factionId": "lamashtu",
    "factionName": "Клан «Ламашту»",
    "description": "Город-Улей «Ин-Нису» («Гнездо Забытых») — второй по величине улей, расположенный вокруг старого, давно остывшего резервного генератора-охладителя. Семьи этого улья славятся лучшими кузнецами-самоучками, перековывающими краденый металлолом в оружие и инструменты. Также здесь живут хорошие стеклодувы, делающие множество стеклянных предметов на заказ для клана.",
    "religion": "lamashtu_cult",
    "religions": [
      {
        "religion": "lamashtu_cult",
        "percent": 80
      },
      {
        "religion": "ezibtu",
        "percent": 12
      },
      {
        "religion": "atheism",
        "percent": 5
      },
      {
        "religion": "yehudimism",
        "percent": 3
      }
    ],
    "religiosity": 75,
    "powerStability": 35,
    "crimeLevel": 70,
    "color": "#b8860b"
  },
  {
    "id": "eribu",
    "name": "Эрибу",
    "zone": "lower",
    "size": "city",
    "specialization": [
      "none"
    ],
    "factionId": "lamashtu",
    "factionName": "Клан «Ламашту»",
    "description": "Для фильтров использована таблица. Размер или назначение в описании могут отличаться.\n\nКрупный Город «Эрибу» («Вход») — самое южное поселение, ближайшее к основным торговым путям на Стык. Несмотря на то, что город меньше других поселений клана, город всё равно организован как город улей с небольшим личным пространством для жильцов. Имеет репутацию самого «цивилизованного»; именно здесь останавливаются караваны, осмелившиеся вести дела с Ламашту.\n\nМестные семьи контролируют внешнюю торговлю и берут свою долю с каждой сделки.",
    "religion": "lamashtu_cult",
    "religions": [
      {
        "religion": "lamashtu_cult",
        "percent": 65
      },
      {
        "religion": "ezibtu",
        "percent": 18
      },
      {
        "religion": "yehudimism",
        "percent": 10
      },
      {
        "religion": "atheism",
        "percent": 7
      }
    ],
    "religiosity": 60,
    "powerStability": 40,
    "crimeLevel": 55,
    "color": "#b8860b"
  },
  {
    "id": "lamashtu-sladkaya-plesen",
    "name": "Собиратели «Сладкой Плесени»",
    "zone": "lower",
    "size": "small",
    "specialization": [
      "resource"
    ],
    "factionId": "lamashtu",
    "factionName": "Клан «Ламашту»",
    "description": "Собиратели «Сладкой Плесени». Три десятка семей, кочующих по самым грязным и влажным техническим тоннелям между Эрибу и Ин-Нису в поисках редкой биолюминесцентной плесени, необходимой для изготовления «Слёз Ламашту». У них нет постоянного жилья, только переносные палатки из шкур. Собиратели отдают Совету Семей 90% добытой плесени, оставляя себе минимум для пропитания.\n\nВзамен они получают железное табу: ни одна Стая не смеет их трогать под страхом мучительной казни в Гнездилище. Любой мародёр, пойманный на грабеже Собирателей, выставляется на «Играх Матери» как предатель. Также взамен они часто просят о помощи совет семей в тех или иных ситуаций.",
    "religion": "lamashtu_cult",
    "religions": [
      {
        "religion": "lamashtu_cult",
        "percent": 85
      },
      {
        "religion": "ezibtu",
        "percent": 8
      },
      {
        "religion": "atheism",
        "percent": 4
      },
      {
        "religion": "yehudimism",
        "percent": 3
      }
    ],
    "religiosity": 85,
    "powerStability": 25,
    "crimeLevel": 65,
    "color": "#b8860b"
  },
  {
    "id": "lamashtu-grelka",
    "name": "«Грелка»",
    "zone": "lower",
    "size": "small",
    "specialization": [
      "resource"
    ],
    "factionId": "lamashtu",
    "factionName": "Клан «Ламашту»",
    "description": "Поселение «Грелка». Небольшой сырьевой город из восьми родов, живущих внутри бункера возле старой насосной станции, где благодаря теплу разлома круглый год растут чахлые съедобные грибы и мох. Грелка платит Ламашту продовольственную дань — 50% урожая каждые две недели, которую забирает специальный отряд из Эрибу. Формального договора нет; если дань задерживается, отряд просто выламывает дверь и забирает людей в рабство.\n\nОднако при регулярных выплатах Грелку не трогают даже конкурирующие Стаи: все знают, что этот бункер — дойная корова Совета, и грабить её — значит посягать на доход улья.",
    "religion": "lamashtu_cult",
    "religions": [
      {
        "religion": "lamashtu_cult",
        "percent": 60
      },
      {
        "religion": "ezibtu",
        "percent": 25
      },
      {
        "religion": "atheism",
        "percent": 10
      },
      {
        "religion": "yehudimism",
        "percent": 5
      }
    ],
    "religiosity": 80,
    "powerStability": 30,
    "crimeLevel": 70,
    "color": "#b8860b"
  },
  {
    "id": "lamashtu-styly-ugol",
    "name": "«Стылый Угол»",
    "zone": "lower",
    "size": "small",
    "specialization": [
      "none"
    ],
    "factionId": "lamashtu",
    "factionName": "Клан «Ламашту»",
    "description": "Город «Стылый Угол». Аморфное поселение беженцев и нищих, не принадлежащих ни к одному роду Ламашту, но живущих прямо у стен столицы возле бывшей вентиляционной камеры, возле восточных подходов Мару-Ишту. Они не имеют права входить в Улей, но могут существовать снаружи, если каждый день выставляют живой щит из десяти человек для самых грязных работ: разбора завалов, чистки коллекторов или переноски трупов во время эпидемий.\n\nКроме того, они отдают 80% всего, что удаётся собрать или вырастить. Взамен их не вырезают полностью и позволяют хоронить мёртвых. Статус «Стылого Угла» — самый шаткий: любая смена настроений в Совете может привести к тому, что их просто сгонят с места или пустят на корм тварям.",
    "religion": "lamashtu_cult",
    "religions": [
      {
        "religion": "lamashtu_cult",
        "percent": 75
      },
      {
        "religion": "ezibtu",
        "percent": 15
      },
      {
        "religion": "yehudimism",
        "percent": 5
      },
      {
        "religion": "atheism",
        "percent": 5
      }
    ],
    "religiosity": 75,
    "powerStability": 15,
    "crimeLevel": 80,
    "color": "#b8860b"
  },
  {
    "id": "bit-askari",
    "name": "Бит-Аскари",
    "zone": "lower",
    "size": "city",
    "specialization": [
      "capital",
      "industrial"
    ],
    "factionId": "askari",
    "factionName": "Клан «Аскари»",
    "description": "Для фильтров использована таблица. Размер или назначение в описании могут отличаться.\n\nСтолица Крупный Производственный Город Бит-Аскари («Дом Врачевателей») — крупный, хорошо укреплённый и цивилизованный город, расположенный в бывшей секции био-фармацевтического комплекса. Жилые кварталы отделены от производственных лабораторий, действует централизованное водоснабжение из очищенных резервуаров, а улицы освещаются стабильными Фотидами.\n\nВ городе есть свой банк, большой рынок, госпиталь для знатных клиентов и даже своего рода «университет» для Плотников-химиков",
    "religion": "ezibtu",
    "religions": [
      {
        "religion": "ezibtu",
        "percent": 80
      },
      {
        "religion": "yehudimism",
        "percent": 10
      },
      {
        "religion": "atheism",
        "percent": 10
      }
    ],
    "religiosity": 55,
    "powerStability": 88,
    "crimeLevel": 20,
    "color": "#b8860b",
    "population": "среднее"
  },
  {
    "id": "tlat-ishkhat",
    "name": "Тлат-Ишхат",
    "zone": "lower",
    "size": "city",
    "specialization": [
      "none"
    ],
    "factionId": "askari",
    "factionName": "Клан «Аскари»",
    "description": "Для фильтров использована таблица. Размер или назначение в описании могут отличаться.\n\nНебольшой Сырьевой Город «Тлат-Ишхат» («Пепельная земля») — небольшое, изолированное поселение в технических этажах, где из радиоактивных отложений и редких минералов кустарным способом добываются уникальные реагенты. Условия труда там чудовищные, живут в колонии в основном каторжники-должники или проданные рабы из других кланов.",
    "religion": "ezibtu",
    "religions": [
      {
        "religion": "ezibtu",
        "percent": 80
      },
      {
        "religion": "yehudimism",
        "percent": 10
      },
      {
        "religion": "atheism",
        "percent": 10
      }
    ],
    "religiosity": 50,
    "powerStability": 82,
    "crimeLevel": 25,
    "color": "#b8860b"
  },
  {
    "id": "maklu",
    "name": "Ма́клу",
    "zone": "lower",
    "size": "small",
    "specialization": [
      "none"
    ],
    "factionId": "askari",
    "factionName": "Клан «Аскари»",
    "description": "Для фильтров использована таблица. Размер или назначение в описании могут отличаться.\n\nНебольшой Производственный Город «Ма́клу» («Сожжение») — засекреченная производственная база, точное местоположение которой неизвестно даже главам других кланов. Именно там, под строжайшей охраной, производятся чистейшие наркотики и самые эффективные медикаменты. Попасть в Маклу можно только по личному приглашению Главы Аскари, и ни один чужеземец, не имеющий такого приглашения, оттуда не возвращался.",
    "religion": "ezibtu",
    "religions": [
      {
        "religion": "ezibtu",
        "percent": 75
      },
      {
        "religion": "yehudimism",
        "percent": 15
      },
      {
        "religion": "atheism",
        "percent": 10
      }
    ],
    "religiosity": 45,
    "powerStability": 78,
    "crimeLevel": 35,
    "color": "#b8860b"
  },
  {
    "id": "askari-sobirateli-slez",
    "name": "Собиратели Слёз",
    "zone": "lower",
    "size": "small",
    "specialization": [
      "resource"
    ],
    "factionId": "askari",
    "factionName": "Клан «Аскари»",
    "description": "Собиратели Слёз — крошечные семейные кланы сталкеров, кочующие по заброшенным лабораториям или химически опасным зонам в поисках спор, химикатов, необычных растений. Найденное сырьё они позже обменивают у Аскари на еду, лекарства и прочие предметы первой необходимости",
    "religion": "ezibtu",
    "religions": [
      {
        "religion": "ezibtu",
        "percent": 70
      },
      {
        "religion": "yehudimism",
        "percent": 15
      },
      {
        "religion": "atheism",
        "percent": 15
      }
    ],
    "religiosity": 50,
    "powerStability": 40,
    "crimeLevel": 45,
    "color": "#b8860b"
  },
  {
    "id": "askari-krasny-mokh",
    "name": "«Красный Мох»",
    "zone": "lower",
    "size": "small",
    "specialization": [
      "resource"
    ],
    "factionId": "askari",
    "factionName": "Клан «Аскари»",
    "description": "Небольшой Сырьевой Город «Красный Мох» — до десятка мелких общин, искусственно выращивающих специфические плесени и мхи на отходах собственного производства еды, который хватает только на прокормку их поселения. Условия: почти весь добытый урожай, интересующий Аскари изымается в счёт уплаты за защиту поселения, поставку медикаментов и иных товаров из других городов.",
    "religion": "ezibtu",
    "religions": [
      {
        "religion": "ezibtu",
        "percent": 75
      },
      {
        "religion": "yehudimism",
        "percent": 15
      },
      {
        "religion": "atheism",
        "percent": 10
      }
    ],
    "religiosity": 55,
    "powerStability": 65,
    "crimeLevel": 40,
    "color": "#b8860b"
  },
  {
    "id": "namtar",
    "name": "Намтар",
    "zone": "lower",
    "size": "large",
    "specialization": [
      "none"
    ],
    "factionId": "coalition",
    "factionName": "Коалиция",
    "description": "Крупный Город Намтар. Старейший и крупнейший город Коалиции. Расположен в гигантской, хорошо сохранившейся секции бывшего Административного Центра Планирования. Выглядит как настоящий лабиринт из офисов, перестроенных в квартиры, банковские залы и прочие необходимые городу помещения. Его основатели — клерки и управленцы, которые спасшиеся в эвакуационном помещении Центра в первые дни апокалипсиса.\n\nВ этом месте спаслось множество умных людей, которые впоследствии взяли управление на себя. После Апокалипсиса Намтар с самого начала богател за счёт умелых ремесленников и финансовых операций, став естественным центром притяжения. Именно здесь появились одни из первых постапокалиптических денег – Намтарская монета, имеющую одну из самых высоких степеней доверия у народов нижних этажей, её даже иногда используют люди со средних этажей, которая, тем не менее из-за недавних наводнивших рынок подделок сильно упала в доверии.\n\nЗдесь располагается Совет Консулов, Верховный Арбитраж, Штаб-Квартира Легиона и Штаб-Квартира Магистратов. В Намтаре расположен крупнейший Намтарский Банк и главная Биржа, где торгуют фьючерсами на урожай или рабов. Здесь находится штаб-квартира Корпуса Миротворцев. Торгует всем, что можно продать. В городе царит плутократическая республика.\n\nВласть принадлежит Совету Гильдий, где заправляют главы самых богатых и влиятельных гильдий купцов, ремесленников и наёмников. Совет Гильдий избирает Префекта — главу города, который и представляет Намтар в Совете Консулов Коалиции. Город является негласным центром Коалиции.",
    "religion": "ezibtu",
    "religions": [
      {
        "religion": "ezibtu",
        "percent": 30
      },
      {
        "religion": "yehudimism",
        "percent": 25
      },
      {
        "religion": "atheism",
        "percent": 20
      },
      {
        "religion": "rishtu",
        "percent": 15
      },
      {
        "religion": "silence_cult",
        "percent": 5
      },
      {
        "religion": "echo_worship",
        "percent": 5
      }
    ],
    "religiosity": 25,
    "powerStability": 85,
    "crimeLevel": 30,
    "color": "#b8860b",
    "population": "большое"
  },
  {
    "id": "faliviv",
    "name": "Фаливив",
    "zone": "lower",
    "size": "large",
    "specialization": [
      "trade"
    ],
    "factionId": "coalition",
    "factionName": "Коалиция",
    "description": "Крупный Торговый Город Фаливив. Построен кланом Барзах с нуля под конец эпохи Барзахаз как «Новый Экономический Центр» в крупной секции-парке. Дорогостоящий проект не оправдал ожиданий, а после Безумной Войны город, захваченный Зубаккаром, восстал и при поддержке формирующейся Коалиции выкупил свою независимость. Крупный, густонаселённый город, по размеру сопоставим с Намтаром.\n\nШирокие, открытые пространства с чахлыми рощами фотидов, искусственными водоемами и зданиями из переработанных материалов, он выглядит куда более современным и упорядоченным, чем большинство городов нижних этажей. Город развлечений и услуг. Главная достопримечательность — Колизей Фаливива, самый престижный на нижних этажах. Победа здесь — пропуск в легенды.\n\nТакже здесь находятся лучшие школы гладиаторов, бордели, рестораны и мастерские по изготовлению экзотических товаров. Торгует адреналином и зрелищами, а также предметами роскоши. Также город является крупным центром работорговли, различные кланы и города отправляют лучших Гладиаторов на Колизей Фаливива каждый год. Город управляется советом Граждан, путём прямой Демократии, где правом голоса обладают все граждане с правами с 16 лет.\n\nВсе Мужчины старше 30 лет обладают правом выставлять инициативы на голосование. Радикальный сторонник «прав городов». В основном же политику Фаливива определяет неформальный Совет Ланнист (владельцев школ гладиаторов), которые ненавидят любые попытки централизации. Они блокируют любые инициативы Намтара по усилению власти Коалиции, опасаясь, что следующим шагом станет ограничение их независимости.\n\nЯрый лоббист слабости Кодекса и силы местных законов.",
    "religion": "yehudimism",
    "religions": [
      {
        "religion": "yehudimism",
        "percent": 35
      },
      {
        "religion": "ezibtu",
        "percent": 24
      },
      {
        "religion": "atheism",
        "percent": 24
      },
      {
        "religion": "rishtu",
        "percent": 17
      }
    ],
    "religiosity": 20,
    "powerStability": 60,
    "crimeLevel": 55,
    "color": "#b8860b",
    "population": "большое"
  },
  {
    "id": "eshman",
    "name": "Эшман",
    "zone": "lower",
    "size": "large",
    "specialization": [
      "trade",
      "industrial"
    ],
    "factionId": "coalition",
    "factionName": "Коалиция",
    "description": "Для фильтров использована таблица. Размер или назначение в описании могут отличаться.\n\nТорговый и Производственный Город Эшман. Город-храм, возникший вокруг места мученической смерти Иешуа Ибн Пантера Га-ноцри. Изначально — военный эвакуационный пункт и институт. После казни Иешуа и предательства Йехуды Бар-Шакера, оставшиеся учёные превратили это место в центр сначала научного, а затем и религиозного поклонения. Сейчас это священное сердце культа Эзибту Ша-ЦСУ.\n\nЭто крупный город, но с очень специфической атмосферой. Половина населения — паломники Эзибту, послушники и Плотники. В центре города, у «Ржавой Стены», никогда не стихает молитвенный гул. Главный товар — Религиозно-Научные труды Эшмана, печатаемые Консилиумом. Торгует также копиями священных текстов, сложными имплантами и аналоговыми приборами, изготовленными лучшими Уммианумами.\n\nТакже предоставляет аудиенции с Машкимами. Из-за того, что город производит самые необычные устройства и из-за того, что большая часть прибывающих в городе – не постоянное население, этот город можно отнести и к Производственному и к Торговому городу. Консилиум Машкимов видит в Коалиции инструмент для продвижения своего влияния. Они стараются дистанцироваться от светских дрязг, но активно вмешиваются, когда вопрос касается технологий или религии.\n\nИх Консул — всегда один из Машкимов.",
    "religion": "ezibtu",
    "religions": [
      {
        "religion": "ezibtu",
        "percent": 85
      },
      {
        "religion": "yehudimism",
        "percent": 10
      },
      {
        "religion": "atheism",
        "percent": 5
      }
    ],
    "religiosity": 95,
    "powerStability": 80,
    "crimeLevel": 10,
    "color": "#b8860b"
  },
  {
    "id": "ulmash",
    "name": "Ульмаш",
    "zone": "lower",
    "size": "city",
    "specialization": [
      "fortress",
      "industrial"
    ],
    "factionId": "coalition",
    "factionName": "Коалиция",
    "description": "Для фильтров использована таблица. Размер или назначение в описании могут отличаться.\n\nПроизводственный Город Ульмаш.  Город, с обороны которого началась Коалиция. Расположен в бывшей Секции Производства Фильтров и Насосов. Его жители лучше всех разбираются в гидравлике и механике высокого давления. Осада Ульмаша стала легендой, а сам город — символом воинской доблести. Мрачные производственные цеха, трубы, везде журчит вода и шипит пар.  Главный производитель насосов, труб, огнемётов и сложной гидравлики на нижних этажах.\n\nЕго воины славятся своим упорством и умением оборонять узкие пространства. Торгует оружием (особенно огнемётами) и сложными механизмами. Лидер фракции «ястребов». Здесь считают, что лучшая защита — это нападение, и лоббируют более агрессивную политику в отношении кланов",
    "religion": "atheism",
    "religions": [
      {
        "religion": "atheism",
        "percent": 70
      },
      {
        "religion": "ezibtu",
        "percent": 15
      },
      {
        "religion": "yehudimism",
        "percent": 15
      }
    ],
    "religiosity": 10,
    "powerStability": 90,
    "crimeLevel": 15,
    "color": "#b8860b"
  },
  {
    "id": "nibru",
    "name": "Нибру",
    "zone": "lower",
    "size": "small",
    "specialization": [
      "trade"
    ],
    "factionId": "coalition",
    "factionName": "Коалиция",
    "description": "Нибру. Небольшой Торговый Город, вытянутый вдоль коридоров и выросший вокруг сложной транспортной развязки, где пересекаются три крупных ничейных коридора и одна заброшенная линия ЛТУ. В отличие от Барзаха, который построил свой успех на контроле над маршрутами, Нибру всегда был городом сталкеров, зарабатывающих на жизнь поиском до апокалиптических ценностей, поиском новых путей и сопровождением караванов.\n\nЗдесь часто собираются самые матёрые и опытные независимые группы сталкеров. Жители Нибру - лучшие проводники и картографы нижних этажей, торгуют услугами проводников, картами, а также служат почтовым хабом Коалиции. Нибру больше всех страдает от пиратства и насилия со стороны кланов, поэтому его Консул чаще голосует за агрессивные меры по защите торговли, поддерживая Ульмаш.\n\nНо как торговый город, он также зависит от кредитов Намтара и поддерживает его финансовые инициативы.",
    "religion": "yehudimism",
    "religions": [
      {
        "religion": "yehudimism",
        "percent": 31
      },
      {
        "religion": "ezibtu",
        "percent": 25
      },
      {
        "religion": "atheism",
        "percent": 25
      },
      {
        "religion": "rishtu",
        "percent": 19
      }
    ],
    "religiosity": 15,
    "powerStability": 65,
    "crimeLevel": 45,
    "color": "#b8860b"
  },
  {
    "id": "dullu",
    "name": "Дуллу",
    "zone": "lower",
    "size": "hive",
    "specialization": [
      "none"
    ],
    "factionId": "coalition",
    "factionName": "Коалиция",
    "description": "Город-Улей Дуллу. Компактный, густонаселенный бедный город-улей, расположенный в перестроенных резервуарах Секции малых баков с водой. Вертикальный лабиринт из переходных мостиков, подвесных платформ и лифтов, где каждый квадратный метр используется с максимальной эффективностью. Воняет химикатами и дубильными веществами. Его многие называют “Страной Бомжей”.\n\nОснован как община кожевников и химиков, Жители Дуллу славятся своим скверным характером, беднотой, но сплочённостью. Является местом выделки кожи и меха, а также производства примитивной взрывчатки и химикатов, таких как клеи, растворители, кислота. Не является каким-то производственным центром, большая часть людей на самообеспечении, чем придётся.\n\nВласть принадлежит Совету Старшин, формируемому из глав самых влиятельных семей. Порядки суровые, семейная честь ценится превыше всего, а кровная месть за оскорбление — обычное дело. Обычно Дуллу занимает нейтральную позицию в Совете Консулов, лоббируя только идеи мирного сосуществования с соседями и экономической помощи городу.",
    "religion": "ezibtu",
    "religions": [
      {
        "religion": "ezibtu",
        "percent": 35
      },
      {
        "religion": "atheism",
        "percent": 25
      },
      {
        "religion": "yehudimism",
        "percent": 20
      },
      {
        "religion": "rishtu",
        "percent": 20
      }
    ],
    "religiosity": 30,
    "powerStability": 70,
    "crimeLevel": 55,
    "color": "#b8860b"
  },
  {
    "id": "guzalu",
    "name": "Гузалу",
    "zone": "lower",
    "size": "small",
    "specialization": [
      "resource"
    ],
    "factionId": "coalition",
    "factionName": "Коалиция",
    "description": "Гузалу. Небольшой сырьевой город, построенный вокруг геотермальной аномалии, которую они называют «Дыхание Башни». Благодаря теплу и свету от разлома здесь смогли создать уникальную экосистему из биолюминесцентных растений и грибов. Это главный аграрный центр Коалиции. Главный поставщик овощей, зелени, грибов и целебных трав. Их Плотники — эксперты в примитивных биотехнологиях.\n\nТоргуют продовольствием, лекарственными травами и рецептами удобрений.",
    "religion": "ezibtu",
    "religions": [
      {
        "religion": "ezibtu",
        "percent": 70
      },
      {
        "religion": "yehudimism",
        "percent": 15
      },
      {
        "religion": "atheism",
        "percent": 15
      }
    ],
    "religiosity": 60,
    "powerStability": 75,
    "crimeLevel": 20,
    "color": "#b8860b"
  },
  {
    "id": "gira",
    "name": "Гира",
    "zone": "lower",
    "size": "small",
    "specialization": [
      "bastion",
      "trade"
    ],
    "factionId": "coalition",
    "factionName": "Коалиция",
    "description": "Бастион Гира. Гира — это уникальное поселение, Бастион, выросший на колоссальном мосту, перекинутом через Глотку (ЦШТР-Ω ). Это стратегически важный пункт, бутылочное горлышко, для прохода к западной части Вавилона-3 и частично Вавилона-2 с 2100 по 3100 этаж. Если вы хотите быстро и относительно безопасно попасть из западных секторов Нижних Этажей в центральные, минуя многодневные обходы через территории Кланов или кишащие мутантами лабиринты, вам придется пройти через Гиру.\n\nИ заплатить. Вырос этот город-крепость из небольшого разбойничьего форпоста, который облагал пошлинами и поборами, а иногда и грабил всех, кто хотел перейти мост. Со временем разбойники осели, построили укрепления и, поняв выгоду легальной торговли, попросились в Коалицию, согласившись соблюдать её Кодекс. В основном, Гира занимается торговлей проходом через мост над Глоткой, а также охотой на различных тварей Глотки, таких как пауки-канатоходцы и вороны.\n\nТакже Торгуют услугами проводников и отрядами, специализирующимися на зачистке тварей в вертикальных шахтах.",
    "religion": "ezibtu",
    "religions": [
      {
        "religion": "yehudimism",
        "percent": 33
      },
      {
        "religion": "ezibtu",
        "percent": 34
      },
      {
        "religion": "atheism",
        "percent": 33
      }
    ],
    "religiosity": 15,
    "powerStability": 65,
    "crimeLevel": 40,
    "color": "#b8860b"
  },
  {
    "id": "styk",
    "name": "Торжище «Стык»",
    "zone": "lower",
    "size": "large",
    "specialization": [
      "trade"
    ],
    "factionId": "independent",
    "factionName": "Независимые",
    "description": "Нейтральный город-государство, крупнейший торговый узел нижних этажей.  Располагается в огромной Секции Торгового центра, которая чудом избежала затопления и разрушения. Удачное расположение на пересечении трёх разных сетей ЛТУ (пусть и обесточенных, но проходимых) и относительно безопасных вертикальных шахт сделало его естественным местом встречи для разрозненных общин.\n\nНесколько сотен лет назад разные группы выживших поняли, что воевать за каждый патрон и каждую банку тушёнки в этом месте бессмысленно. Проще договориться. Так родился неписаный закон «Стыка»: «Кровь не льётся там, где звенит монета». Управляет городом Совет Старейшин, в который входят представители самых влиятельных кланов нижних этажей, а именно Зубаккара, Ганталя, Барзаха, Ламашту и Аскари, также один старейшина из Коалиции и нейтральный глава города — Смотрящий, который следит за соблюдением правил торговли.\n\nСмотрящего выбирают из Плотников, так как их статус шаманов и инженеров делает их уважаемыми для всех и держит вне подозрений в корысти. Сердце города — рыночная площадь, на которой торгуют представители Кланов, Членов Коалиции и независимые торговцы. В ходу всё: еда, вода, патроны, инструменты, детали, информация и даже право прохода через контролируемые территории.\n\nВ городе нет постоянных жителей, в основном люди, которые здесь живут – это либо временные торговцы, либо продавцы услуг (например отельных), либо временные жители. Город защищает своя личная армия, которая формируется из солдат разных кланов, формально она подчинена Смотрящему, но в ней велико влияние Старейшин (так как армия все-таки набиралась из членов кланов).\n\nВажно отметить, что Стык находится под совместным управлением Кланов и члена Коалиции, но формально он является отдельным от Кланов и Коалицией образованием. В городе располагается мощные СДВ и НЧ передатчики, работающие в качестве маяка и регулярно передающие сигналы, по силе которого можно определить местоположение города. 1 Крупный Торговый Город.\n\nЗадолго до официального нейтралитета здесь уже действовал неписаный запрет на кровопролитие. Торжище развивали люди Барзаха. После штурма Стыка силами Зубаккара и Ганталя по инициативе Ашшур-данинанни I город получил нейтральный статус.",
    "religion": "yehudimism",
    "religions": [
      {
        "religion": "yehudimism",
        "percent": 39
      },
      {
        "religion": "ezibtu",
        "percent": 22
      },
      {
        "religion": "atheism",
        "percent": 22
      },
      {
        "religion": "rishtu",
        "percent": 17
      }
    ],
    "religiosity": 10,
    "powerStability": 55,
    "crimeLevel": 50,
    "color": "#b8860b"
  },
  {
    "id": "kromka",
    "name": "Кромка",
    "zone": "special",
    "size": "small",
    "specialization": [
      "trade"
    ],
    "factionId": "independent",
    "factionName": "Независимые",
    "description": "Поселение «Кромка» (этажи жизни, рядом с Разросшимся и Грибным Лесом): Это поселение изгоев, охотников и добытчиков. Само поселение находится в относительно безопасной «серой зоне» — на старых технических этажах, которые оба леса пока не освоили. Но главный промысел жителей происходит на границе двух биомов. «Кромка» возникла как убежище для тех, кто не смог прижиться ни в одном из обществ нижних или средних этажей.\n\nПреступники, изгнанники, диссиденты, авантюристы — все они стеклись сюда, привлечённые единственным ресурсом, которого больше нигде нет: возможностью охотиться на уникальных тварей. Порядок тут такой, анархия с сильным элементом взаимовыручки. Здесь нет правительства, есть неписаные законы чести. Споры решаются на дуэлях или через арбитраж самых уважаемых старожилов.\n\nГлавный товар — «продукты леса»: шкуры и когти хищных растений, ферменты из плотоядных лиан, яды из грибов, а также информация о том, какой участок леса активен сегодня, а какой можно пересечь. Также люди здесь часто охотятся на ослабленных Лесами Хтонических тварей, продукты из которых тоже продаются. Также здесь можно нанять проводника через «Этажи жизни».\n\nЛюди Кромки редко, но торгуют и людьми Разросшегося Леса, которых они во время своей охоты смогли похитить. Лес стремится узнать их местонахождение и если он узнает, то пошлёт множество своих тварей на уничтожение Кромки. 1 Небольшой Торговый Город.",
    "religion": "forest_collective",
    "religions": [
      {
        "religion": "forest_collective",
        "percent": 33
      },
      {
        "religion": "ezibtu",
        "percent": 22
      },
      {
        "religion": "atheism",
        "percent": 28
      },
      {
        "religion": "yehudimism",
        "percent": 17
      }
    ],
    "religiosity": 5,
    "powerStability": 20,
    "crimeLevel": 70,
    "color": "#22c55e"
  },
  {
    "id": "witnesses-buffer",
    "name": "Город у буферной зоны",
    "zone": "middle",
    "size": "small",
    "specialization": [
      "none"
    ],
    "factionId": "witnesses",
    "factionName": "Свидетели Эха",
    "description": "Небольшой город недалеко от буферной зоны. Сборище Паломников и последователей культа. Религиозная община, сохраняющая рассудок благодаря духовным практикам. Паломники добираются до Секции перегоревших Экранов.",
    "religion": "echo_worship",
    "religions": [
      {
        "religion": "echo_worship",
        "percent": 85
      },
      {
        "religion": "ezibtu",
        "percent": 10
      },
      {
        "religion": "atheism",
        "percent": 5
      }
    ],
    "religiosity": 90,
    "powerStability": 50,
    "crimeLevel": 25,
    "color": "#94a3b8"
  },
  {
    "id": "witnesses-upper",
    "name": "Город на средних этажах",
    "zone": "middle",
    "size": "city",
    "specialization": [
      "none"
    ],
    "factionId": "witnesses",
    "factionName": "Свидетели Эха",
    "description": "Город Свидетелей Эха на границе с высокими этажами. Перевалочный пункт для Паломников. Харизматичные священники убеждают остаться, принося пользу городу. Свидетели не строят город выше, опасаясь святых ангелов.",
    "religion": "echo_worship",
    "religions": [
      {
        "religion": "echo_worship",
        "percent": 95
      },
      {
        "religion": "ezibtu",
        "percent": 3
      },
      {
        "religion": "atheism",
        "percent": 2
      }
    ],
    "religiosity": 95,
    "powerStability": 55,
    "crimeLevel": 30,
    "color": "#94a3b8"
  },
  {
    id:"tatkabat", name:"Таткабат", zone:"middle", size:"large", specialization:["capital","bastion"],
    factionId:"military", factionName:"Единая Вавилонская Армия", estimated:true,
    description:"Столица ЕВА в довоенном бункере, выдержавшем двухвековую осаду автоматонов. За бронированными перекрытиями скрыты казармы, заводы, арсеналы и склады. В Зале Павших высечены имена героев Великой войны с Машинами. Чужакам разрешают торговать лишь у входа.",
    religion:"atheism",religions:[{religion:"atheism",percent:95},{religion:"ezibtu",percent:5}],
    religiosity:5,powerStability:98,crimeLevel:4,color:"#94a3b8"
  },
  {
    id:"sarta", name:"Сарта", zone:"middle", size:"city", specialization:["fortress","industrial"],
    factionId:"military", factionName:"Единая Вавилонская Армия", estimated:true,
    description:"Второй по величине город ЕВА. За несколькими линиями обороны находятся сельскохозяйственные угодья и промышленные предприятия, снабжающие армию. Граждан здесь больше, чем воинов, и жизнь спокойнее, чем в Таткабате. Посторонних допускают только к торговому посту.",
    religion:"atheism",religions:[{religion:"atheism",percent:90},{religion:"ezibtu",percent:5},{religion:"yehudimism",percent:5}],
    religiosity:10,powerStability:94,crimeLevel:6,color:"#94a3b8"
  },
  {
    "id": "military-settlement-1",
    "name": "Поселение Военных (1)",
    "zone": "middle",
    "size": "outpost",
    "specialization": [
      "none"
    ],
    "factionId": "military",
    "factionName": "Единая Вавилонская Армия",
    "description": "Названия двух поселений на средних этажах неизвестны. Их соответствие Таткабату и Сарте не установлено.",
    "religion": "atheism",
    "religions": [
      {
        "religion": "atheism",
        "percent": 90
      },
      {
        "religion": "ezibtu",
        "percent": 5
      },
      {
        "religion": "yehudimism",
        "percent": 5
      }
    ],
    "religiosity": 5,
    "powerStability": 95,
    "crimeLevel": 5,
    "color": "#94a3b8"
  },
  {
    "id": "military-settlement-2",
    "name": "Поселение Военных (2)",
    "zone": "middle",
    "size": "outpost",
    "specialization": [
      "none"
    ],
    "factionId": "military",
    "factionName": "Единая Вавилонская Армия",
    "description": "Названия двух поселений на средних этажах неизвестны. Их соответствие Таткабату и Сарте не установлено.",
    "religion": "atheism",
    "religions": [
      {
        "religion": "atheism",
        "percent": 90
      },
      {
        "religion": "ezibtu",
        "percent": 5
      },
      {
        "religion": "yehudimism",
        "percent": 5
      }
    ],
    "religiosity": 5,
    "powerStability": 95,
    "crimeLevel": 5,
    "color": "#94a3b8"
  },
  {
    "id": "military-fortpost",
    "name": "Кура (Фортпост Военных)",
    "zone": "lower",
    "size": "outpost",
    "specialization": [
      "fortress"
    ],
    "factionId": "military",
    "factionName": "Единая Вавилонская Армия",
    "description": "Форпост «Ку́ра»: Единственное внешнее владение ЕВА, расположенное значительно ниже, на нижних этажах, на границе с буферными этажами. Здесь всего несколько граждан, нужных для обслуживания пункта, а весь контингент Форпоста периодически сменяется. Несмотря на то, что для смены форпоста, людям приходится проходить через буферные этажи, опыт военных позволяет им пересекать их с минимальными потерями, а чаще всего – вовсе без потерь.\n\nСвязь со столицей осуществляется через сеть ЦСУ. Фактически Кура – это мощный наблюдательный и перевалочный пункт. Кура служит для сбора информации о «дикарях» с нижних этажей, вербовки редких специалистов для собственной агентурной сети или, в крайних случаях, для дальнейшей отправки в Таткабат, а также для проведения разведывательных рейдов.\n\nИменно через Куру ЕВА поддерживает минимальный контакт с нижними этажами, продавая излишки вооружения на входе в Форпост в обмен на редкое сырьё.",
    "religion": "atheism",
    "religions": [
      {
        "religion": "atheism",
        "percent": 95
      },
      {
        "religion": "ezibtu",
        "percent": 5
      }
    ],
    "religiosity": 5,
    "powerStability": 95,
    "crimeLevel": 5,
    "color": "#94a3b8"
  },
  {
    "id": "librarians-city",
    "name": "Город в Библиотеке",
    "zone": "middle",
    "size": "small",
    "specialization": [
      "none"
    ],
    "factionId": "librarians",
    "factionName": "Орден Библиотекарей",
    "description": "Город в хорошо сохранившейся части 40-этажной Вавилонской Библиотеки. Затворнический орден учёных-монахов. Хранители знаний, культ тишины. Торгуют копиями книг и информацией.",
    "religion": "silence_cult",
    "religions": [
      {
        "religion": "silence_cult",
        "percent": 90
      },
      {
        "religion": "atheism",
        "percent": 5
      },
      {
        "religion": "ezibtu",
        "percent": 5
      }
    ],
    "religiosity": 80,
    "powerStability": 85,
    "crimeLevel": 5,
    "color": "#94a3b8"
  },
  {
    "id": "silent-brotherhood-city",
    "name": "Город Молчальников",
    "zone": "middle",
    "size": "small",
    "specialization": [
      "none"
    ],
    "factionId": "silent-brotherhood",
    "factionName": "Молчальники",
    "description": "Небольшой город в пустой жилой секции. Обет полного молчания — общаются жестами и записками. Заложили большинство проходов кирпичом и бетоном. Раз в год каждый имеет право произнести одно слово.",
    "religion": "silence_cult",
    "religions": [
      {
        "religion": "silence_cult",
        "percent": 95
      },
      {
        "religion": "atheism",
        "percent": 5
      }
    ],
    "religiosity": 98,
    "powerStability": 90,
    "crimeLevel": 2,
    "color": "#94a3b8"
  },
  {
    "id": "dawn-colony-city",
    "name": "Город Рассвета",
    "zone": "middle",
    "size": "city",
    "specialization": [
      "none"
    ],
    "factionId": "dawn-colony",
    "factionName": "Колония «Рассвет»",
    "description": "Рассвет занимает жилой комплекс рядом с действующей гидропонной фермой. В таблице поселение обозначено как город, в сводке колонии — как крупный город.",
    "religion": "atheism",
    "religions": [
      {
        "religion": "atheism",
        "percent": 79
      },
      {
        "religion": "ezibtu",
        "percent": 11
      },
      {
        "religion": "yehudimism",
        "percent": 10
      }
    ],
    "religiosity": 35,
    "powerStability": 80,
    "crimeLevel": 15,
    "color": "#94a3b8"
  },
  {
    "id": "dawn-outpost",
    "name": "Форпост Рассвета",
    "zone": "middle",
    "size": "outpost",
    "specialization": [
      "fortress"
    ],
    "factionId": "dawn-colony",
    "factionName": "Колония «Рассвет»",
    "description": "Укреплённый форпост колонии «Рассвет». За оборону форпоста и города отвечает ополчение.",
    "religion": "atheism",
    "religions": [
      {
        "religion": "atheism",
        "percent": 80
      },
      {
        "religion": "ezibtu",
        "percent": 10
      },
      {
        "religion": "yehudimism",
        "percent": 10
      }
    ],
    "religiosity": 30,
    "powerStability": 80,
    "crimeLevel": 15,
    "color": "#94a3b8"
  },
  {
    "id": "forest-city-1",
    "name": "Город Леса (1)",
    "zone": "special",
    "size": "small",
    "specialization": [
      "none"
    ],
    "factionId": "forest-people",
    "factionName": "Лесные жители",
    "description": "Один из двух небольших городов в Разросшемся лесу. Жители зависят от спор Леса и получают от него пищу. Время основания каждого города неизвестно.",
    "religion": "forest_collective",
    "religions": [
      {
        "religion": "forest_collective",
        "percent": 100
      }
    ],
    "religiosity": 100,
    "powerStability": 70,
    "crimeLevel": 10,
    "color": "#22c55e"
  },
  {
    "id": "forest-city-2",
    "name": "Город Леса (2)",
    "zone": "special",
    "size": "small",
    "specialization": [
      "none"
    ],
    "factionId": "forest-people",
    "factionName": "Лесные жители",
    "description": "Один из двух небольших городов в Разросшемся лесу. Жители зависят от спор Леса и получают от него пищу. Время основания каждого города неизвестно.",
    "religion": "forest_collective",
    "religions": [
      {
        "religion": "forest_collective",
        "percent": 100
      }
    ],
    "religiosity": 100,
    "powerStability": 70,
    "crimeLevel": 10,
    "color": "#22c55e"
  }
];
