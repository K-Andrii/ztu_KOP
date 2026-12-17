import styles from './ViewToggle.module.css';

export default function ViewToggle({ isDark, onToggle }) {
  return (
    <button type="button" className={styles.toggleBtn} onClick={onToggle}>
      {isDark ? 'Світла тема' : 'Темна тема'}
    </button>
  );
}
