# Епідемстатистика Dashboard (Варіант №8)

**Автор:** Каленюк Андрій (ВТ-24-2)  
**API:** [disease.sh](https://disease.sh/v3/covid-19/countries)

## Гілки

- `lab1` — базові віджети на мок-даних
- `lab2` — інтеграція з API (Redux Toolkit + RTK Query), таблиця, сортування, живі KPI *(поточна)*

## Що реалізовано (ЛР2)

- Завантаження реальних даних через **RTK Query** (`src/api/diseaseApi.js`) з кешуванням у Redux Store.
- Поділ на контейнер (`Dashboard`) та презентаційні компоненти (`CountryTable`, `KpiCard`, `QueryStatus`, `ViewToggle`).
- Стани запиту: `loading`, `error` (з повторним запитом `refetch`) та `empty`.
- Таблиця країн із імутабельним сортуванням (`asc` / `desc`) і живим перерахунком KPI.
- Перемикач світлої/темної теми на CSS-змінних.

## Запуск

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint     # перевірка ESLint
npm run build    # продакшн-збірка