import styles from './Spinner.module.css';

const SIZE_CLASSES = {
  sm: styles.sm,
  md: styles.md,
  lg: styles.lg,
};

export default function Spinner({ size = 'md', className = '' }) {
  const sizeClass = SIZE_CLASSES[size] || styles.md;
  const classes = [styles.spinner, sizeClass, className]
    .filter(Boolean)
    .join(' ');

  return <span className={classes} />;
}
