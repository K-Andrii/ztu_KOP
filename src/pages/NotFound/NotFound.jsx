import { Link } from 'react-router';

import Badge from '@/components/atoms/Badge/Badge.jsx';
import Card from '@/components/atoms/Card/Card.jsx';
import { ROUTES } from '@/constants/routes.js';

import styles from './NotFound.module.css';

export default function NotFound() {
  return (
    <Card padding="lg" className={styles.wrapper}>
      <Badge variant="danger">Помилка 404</Badge>
      <p className={styles.code}>404</p>
      <h1 className={styles.title}>Сторінку не знайдено</h1>
      <p className={styles.description}>
        Запитаний маршрут не існує або був переміщений.
      </p>
      <Link to={ROUTES.HOME} className={styles.homeLink}>
        На головну
      </Link>
    </Card>
  );
}
