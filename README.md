# Епідемстатистика Dashboard (Варіант №8)

**Автор:** Каленюк Андрій (ВТ-24-2)  
**API:** [disease.sh](https://disease.sh/v3/covid-19/countries)

## Гілки

- `lab1` — базові віджети на мок-даних
- `lab2` — інтеграція з API (Redux Toolkit + RTK Query), таблиця, сортування, живі KPI
- `lab3` — панель фільтрів, власні хуки (`useDebounce`, `useCountriesData`), стан фільтрів у Redux
- `lab4` — роутинг (React Router), дрілдаун на сторінку деталей, глобальна тема в Redux
- `lab5` — обране, графіки Recharts (головна + історія по днях), перемикач типу графіка в Redux
- `lab6` — дизайн-токени, Atomic Design, UI-бібліотека та Storybook *(поточна)*

## Що реалізовано (ЛР6)

- Винесено дизайн-токени (кольори світлої/темної тем, типографіка, відступи, радіуси, тіні) у `src/styles/tokens.css`.
- Реалізовано 7 базових UI-компонентів (`Badge`, `Button`, `Card`, `Checkbox`, `Input`, `Select`, `Spinner`) і
  реорганізовано проєкт за **Atomic Design** (`atoms/`, `molecules/`, `organisms/`).
- Усі сторінки та `MainLayout` переведено на компоненти цієї бібліотеки зі збереженням функціональності ЛР1–ЛР5.
- Налаштовано **Storybook 11** (`@storybook/react-vite`) із перемиканням світлої/темної теми в тулбарі (`data-theme`) та
  CSF 3 сторісами (`autodocs`, `argTypes`) для всіх 7 атомів і 4 молекул.

## Запуск

```bash
npm install
npm run dev              # дашборд: http://localhost:3000
npm run storybook        # Storybook: http://localhost:6006
npm run lint             # перевірка ESLint
npm run build            # продакшн-збірка
npm run build-storybook  # статична збірка Storybook
```