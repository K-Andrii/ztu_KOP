import styles from './FormField.module.css';

export default function FormField({
  label,
  htmlFor,
  className = '',
  children,
}) {
  const classes = [styles.field, className].filter(Boolean).join(' ');

  return (
    <div className={classes}>
      <label htmlFor={htmlFor} className={styles.label}>
        {label}
      </label>
      {children}
    </div>
  );
}
