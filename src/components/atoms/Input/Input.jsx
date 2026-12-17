import styles from './Input.module.css';

export default function Input({
  value,
  onChange,
  placeholder = '',
  type = 'text',
  id,
  disabled = false,
  className = '',
}) {
  const classes = [styles.input, className].filter(Boolean).join(' ');

  return (
    <input
      id={id}
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      disabled={disabled}
      className={classes}
    />
  );
}
