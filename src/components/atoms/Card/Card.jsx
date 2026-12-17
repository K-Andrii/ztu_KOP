import styles from './Card.module.css';

const PADDING_CLASSES = {
  none: styles.paddingNone,
  sm: styles.paddingSm,
  md: styles.paddingMd,
  lg: styles.paddingLg,
};

export default function Card({ padding = 'md', className = '', children }) {
  const paddingClass = PADDING_CLASSES[padding] || styles.paddingMd;
  const classes = [styles.card, paddingClass, className]
    .filter(Boolean)
    .join(' ');

  return <div className={classes}>{children}</div>;
}
