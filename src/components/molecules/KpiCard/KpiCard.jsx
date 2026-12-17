import Badge from '@/components/atoms/Badge/Badge.jsx';
import Card from '@/components/atoms/Card/Card.jsx';

import styles from './KpiCard.module.css';

export default function KpiCard({
  title,
  value,
  trend,
  trendVariant = 'accent',
}) {
  let trendElement = null;
  if (trend) {
    trendElement = <Badge variant={trendVariant}>{trend}</Badge>;
  }

  return (
    <Card padding="md" className={styles.card}>
      <p className={styles.title}>{title}</p>
      <p className={styles.value}>{value}</p>
      {trendElement}
    </Card>
  );
}
