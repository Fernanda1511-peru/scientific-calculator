import styles from './CalcButton.module.css'

export function CalcButton({ label, onClick, variant = 'digit', wide = false, tall = false, active = false }) {
  return (
    <button
      className={[
        styles.btn,
        styles[variant],
        wide ? styles.wide : '',
        tall ? styles.tall : '',
        active ? styles.active : '',
      ].join(' ')}
      onClick={onClick}
      type="button"
    >
      <span className={styles.label}>{label}</span>
    </button>
  )
}
