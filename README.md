# Епідемстатистика Dashboard (Варіант №8)

**Автор:** Каленюк Андрій (ВТ-24-2)  
**API:** [disease.sh](https://disease.sh/v3/covid-19/countries)

## Гілки

- `lab1` — базові віджети на мок-даних
- `lab2` — інтеграція з API (Redux Toolkit + RTK Query), таблиця, сортування, живі KPI
- `lab3` — панель фільтрів, власні хуки (`useDebounce`, `useCountriesData`), стан фільтрів у Redux *(поточна)*

## Що реалізовано (ЛР3)

- Контрольована панель фільтрів (`FilterPanel`): пошук за країною, фільтр за континентом, мінімальна кількість випадків,
  лічильник збігів і кнопка скидання.
- Стан фільтрів винесено в Redux Toolkit (`src/store/slices/filtersSlice.js`).
- Власні хуки в `src/hooks/`:
    - `useDebounce` — затримка вводу пошуку (400 мс) з очищенням таймера;
    - `useCountriesData` — інкапсуляція запиту RTK Query, фільтрації, сортування та розрахунку KPI.
- Живий перерахунок KPI-карток і коректний стан `empty` для відфільтрованої вибірки.

## Запуск

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint     # перевірка ESLint
npm run build    # продакшн-збірка