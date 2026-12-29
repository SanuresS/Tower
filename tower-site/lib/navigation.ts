export const pages = [
  ["/", "Главная"],
  ["/lore", "Лор"],
  ["/tower", "Башня"],
  ["/bestiary", "Существа"],
  ["/factions", "Фракции"],
  ["/cities", "Города"],
  ["/economy", "Экономика"],
] as const;
export const normalize = (s: string) =>
  s.toLowerCase().replaceAll("́", "").replaceAll("ё", "е").trim();
export const num = (n: number) => String(n).padStart(2, "0");
