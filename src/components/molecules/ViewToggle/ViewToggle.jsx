import Button from '@/components/atoms/Button/Button.jsx';

import styles from './ViewToggle.module.css';

export default function ViewToggle({ isDark, onToggle }) {
  const label = isDark ? 'Світла тема' : 'Темна тема';

  return (
    <Button
      variant="secondary"
      size="md"
      className={styles.toggleBtn}
      onClick={onToggle}
    >
      {label}
    </Button>
  );
}
