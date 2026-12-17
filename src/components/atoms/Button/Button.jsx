import styles from './Button.module.css';

const VARIANT_CLASSES = {
  primary: styles.primary,
  secondary: styles.secondary,
  ghost: styles.ghost,
};

const SIZE_CLASSES = {
  sm: styles.sm,
  md: styles.md,
};

export default function Button({
  variant = 'secondary',
  size = 'md',
  active = false,
  disabled = false,
  type = 'button',
  onClick,
  className = '',
  children,
}) {
  const variantClass = VARIANT_CLASSES[variant] || styles.secondary;
  const sizeClass = SIZE_CLASSES[size] || styles.md;
  const activeClass = active ? styles.active : '';

  const classes = [
    styles.button,
    variantClass,
    sizeClass,
    activeClass,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
