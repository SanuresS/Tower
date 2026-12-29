# Вавилонская Башня

Русскоязычный сайт проекта «Вавилонская Башня», посвящённый миру игры, устройству мегаструктуры, истории, существам, фракциям и городам.

## Документация проекта

- [Дизайн-документ v8 (Markdown)](../Бащня_v8.md) — актуальная версия для работы с текстом и таблицами, с оглавлением и ссылками на разделы.
- [Дизайн-документ v8 (Word)](../Башня%20v8.docx) — первичный источник.
- [AGENTS.md](AGENTS.md) — карта файлов сайта, связь с разделами диздока и особенности работы с лором.

## Структура

| Каталог | Назначение |
| --- | --- |
| [app/](app/) | Маршруты Next.js: главная, лор, Башня, бестиарий, фракции, города |
| [data/](data/) | Типизированные данные для разделов сайта |
| [components/](components/) | Повторно используемые компоненты и блоки страниц |
| [lib/](lib/) | Тема Ant Design и вспомогательные функции |
| [public/pictures/](public/pictures/) | Изображения для бестиария и другие иллюстрации |

Сайт использует Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 и Ant Design 6. Данные в `data/` необходимо сверять с диздоком v8 при обновлении контента.

## Локальный запуск

Из корня репозитория:

```bash
cd tower-site
npm ci
npm run dev
```

Открыть [http://localhost:3000](http://localhost:3000).

Другие команды:

```bash
npm run lint
npm run build
npm run start
```

`npm run start` запускает production-сборку после `npm run build`.

## Ссылки

- [Документация Next.js](https://nextjs.org/docs)
- [Документация Ant Design](https://ant.design/components/overview)
- [Развёртывание Next.js](https://nextjs.org/docs/app/building-your-application/deploying)
