import { Link } from 'react-router';

import { ROUTES } from '@/constants/routes.js';

import styles from './NotFound.module.css';

export default function NotFound() {
  return (
    <section className={styles.wrapper}>
      <p className={styles.code}>404</p>
      <h1 className={styles.title}>Сторінку не знайдено</h1>
      <p className={styles.description}>
        Запитаний маршрут не існує або був переміщений.
      </p>
      <Link to={ROUTES.HOME} className={styles.homeLink}>
        На головну
      </Link>
    </section>
  );
}
