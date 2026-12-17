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
      <div className={styles.stateBox}>
        <div className={styles.spinner} />
        <p className={styles.message}>Завантаження статистики країн...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className={`${styles.stateBox} ${styles.errorBox}`}>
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
    const text = emptyMessage || 'Дані по країнах відсутні.';

    return (
      <div className={styles.stateBox}>
        <p className={styles.message}>{text}</p>
      </div>
    );
  }

  return null;
}
