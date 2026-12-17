import styles from './Select.module.css';

export default function Select({
  value,
  onChange,
  options = [],
  id,
  disabled = false,
  className = '',
}) {
  const classes = [styles.select, className].filter(Boolean).join(' ');

  return (
    <select
      id={id}
      value={value}
      onChange={onChange}
      disabled={disabled}
      className={classes}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
