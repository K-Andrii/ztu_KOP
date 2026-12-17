import styles from './QueryStatus.module.css';

// Відображення станів запиту (завантаження, помилка, порожній список)
export default function QueryStatus({ isLoading, isError, isEmpty, onRetry }) {
  if (isLoading) {
    return (
      <div className={styles.stateBox} role="status">
        <div className={styles.spinner} aria-hidden="true" />
        <p className={styles.message}>Завантаження статистики країн...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className={`${styles.stateBox} ${styles.errorBox}`} role="alert">
        <p className={styles.errorTitle}>Помилка завантаження даних</p>
        <p className={styles.message}>
          Не вдалося отримати статистику із сервера disease.sh.
        </p>
        <button type="button" className={styles.retryBtn} onClick={onRetry}>
          Спробувати знову
        </button>
      </div>
    );
  }

  if (isEmpty) {
    return (
      <div className={styles.stateBox}>
        <p className={styles.message}>Дані по країнах відсутні.</p>
      </div>
    );
  }

  return null;
}
