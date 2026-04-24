import { useEffect, useRef } from 'react'
import styles from './Display.module.css'

export function Display({ displayValue, exprLabel, angleMode, isInverse, hasMemory, flashKey }) {
  const mainRef = useRef(null)

  useEffect(() => {
    const el = mainRef.current
    if (!el) return
    el.classList.remove(styles.flash)
    // Force reflow
    void el.offsetWidth
    el.classList.add(styles.flash)
  }, [flashKey])

  const fontSize = displayValue.length > 12 ? '24px'
    : displayValue.length > 8 ? '32px'
    : '44px'

  return (
    <div className={styles.display}>
      <div className={styles.statusRow}>
        <div className={styles.badges}>
          <span className={styles.badge}>{angleMode.toUpperCase()}</span>
          {isInverse && <span className={`${styles.badge} ${styles.invBadge}`}>INV</span>}
          {hasMemory && <span className={`${styles.badge} ${styles.memBadge}`}>M</span>}
        </div>
      </div>
      <div className={styles.exprLabel}>{exprLabel || '\u00a0'}</div>
      <div
        ref={mainRef}
        className={styles.mainValue}
        style={{ fontSize }}
      >
        {displayValue}
      </div>
    </div>
  )
}
