import styles from './Checkbox.module.css';

export default function Checkbox({
  checked = false,
  onChange,
  label,
  id,
  disabled = false,
  className = '',
}) {
  const disabledClass = disabled ? styles.disabled : '';
  const classes = [styles.wrapper, disabledClass, className]
    .filter(Boolean)
    .join(' ');

  let labelElement = null;
  if (label) {
    labelElement = <span className={styles.label}>{label}</span>;
  }

  return (
    <label htmlFor={id} className={classes}>
      <input
        id={id}
        type="checkbox"
        className={styles.checkbox}
        checked={Boolean(checked)}
        onChange={onChange}
        disabled={disabled}
      />
      {labelElement}
    </label>
  );
}
