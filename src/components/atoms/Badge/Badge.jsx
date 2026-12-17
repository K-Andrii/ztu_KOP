import styles from './Badge.module.css';

const VARIANT_CLASSES = {
  default: styles.default,
  accent: styles.accent,
  success: styles.success,
  danger: styles.danger,
};

export default function Badge({
  variant = 'default',
  className = '',
  children,
}) {
  const variantClass = VARIANT_CLASSES[variant] || styles.default;
  const classes = [styles.badge, variantClass, className]
    .filter(Boolean)
    .join(' ');

  return <span className={classes}>{children}</span>;
}
