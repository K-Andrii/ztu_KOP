# Епідемстатистика Dashboard (Варіант №8)

**Автор:** Каленюк Андрій (ВТ-24-2)  
**API:** [disease.sh](https://disease.sh/v3/covid-19/countries)

## Гілки

- `lab1` — базові віджети на мок-даних
- `lab2` — інтеграція з API (Redux Toolkit + RTK Query), таблиця, сортування, живі KPI
- `lab3` — панель фільтрів, власні хуки (`useDebounce`, `useCountriesData`), стан фільтрів у Redux
- `lab4` — роутинг (React Router), дрілдаун на сторінку деталей, глобальна тема в Redux *(поточна)*

## Що реалізовано (ЛР4)

- Налаштовано маршрутизацію через **React Router** (`/` — дашборд, `/country/:name` — деталі країни, редірект із
  `/country`, сторінка 404 для `*`).
- Додано спільний `MainLayout` із шапкою, перемикачем теми та `<Outlet />`.
- Реалізовано дрілдаун по кліку на рядок таблиці зі сторінкою `CountryDetails` (розширена статистика через
  `getCountryByName` в `diseaseApi.js`, обробка неіснуючого маршруту/країни та повернення на головну зі збереженням
  фільтрів).
- Тему (світла/темна) винесено у глобальний Redux-слайс (`src/store/slices/themeSlice.js`) для всіх сторінок без prop
  drilling.

## Запуск

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint     # перевірка ESLint
npm run build    # продакшн-збірка