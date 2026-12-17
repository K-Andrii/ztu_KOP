import Button from '@/components/atoms/Button/Button.jsx';
import Card from '@/components/atoms/Card/Card.jsx';
import Spinner from '@/components/atoms/Spinner/Spinner.jsx';

import styles from './QueryStatus.module.css';

export default function QueryStatus({
  isLoading,
  isError,
  isEmpty,
  emptyMessage,
  onRetry,
}) {
  if (isLoading) {
    return (
      <Card padding="lg" className={styles.stateBox}>
        <Spinner size="md" />
        <p className={styles.message}>Завантаження статистики країн...</p>
      </Card>
    );
  }

  if (isError) {
    let retryButton = null;
    if (onRetry) {
      retryButton = (
        <Button
          variant="primary"
          size="md"
          className={styles.retryBtn}
          onClick={onRetry}
        >
          Спробувати знову
        </Button>
      );
    }

    return (
      <Card padding="lg" className={`${styles.stateBox} ${styles.errorBox}`}>
        <p className={styles.errorTitle}>Помилка завантаження даних</p>
        <p className={styles.message}>
          Не вдалося отримати статистику із сервера disease.sh.
        </p>
        {retryButton}
      </Card>
    );
  }

  if (isEmpty) {
    const text = emptyMessage || 'Дані по країнах відсутні.';

    return (
      <Card padding="lg" className={styles.stateBox}>
        <p className={styles.message}>{text}</p>
      </Card>
    );
  }

  return null;
}
