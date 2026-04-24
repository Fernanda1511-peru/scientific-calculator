import { useCalculator } from '../hooks/useCalculator'
import { Display } from './Display'
import { CalcButton } from './CalcButton'
import styles from './Calculator.module.css'

export function Calculator() {
  const calc = useCalculator()

  const {
    displayValue, exprLabel, angleMode, setAngleMode,
    isInverse, setIsInverse, hasMemory, flashKey,
    appendDigit, appendDecimal, appendOperator, appendConstant,
    applyFunction, appendPower, toggleSign, calculate,
    allClear, clearEntry, backspace,
    memClear, memRecall, memStore, memAdd, memSub,
  } = calc

  const sinLabel = isInverse ? 'sin⁻¹' : 'sin'
  const cosLabel = isInverse ? 'cos⁻¹' : 'cos'
  const tanLabel = isInverse ? 'tan⁻¹' : 'tan'
  const logLabel = isInverse ? '10ˣ'  : 'log'
  const lnLabel  = isInverse ? 'eˣ'   : 'ln'
  const sqrtLabel = isInverse ? 'x²'  : '√x'
  const cbrtLabel = isInverse ? 'x³'  : '∛x'

  return (
    <div className={styles.wrapper}>
      <div className={styles.calculator}>
        {/* Header */}
        <div className={styles.header}>
          <span className={styles.title}>calc</span>
          <div className={styles.modeSwitcher}>
            {['deg', 'rad', 'grad'].map(m => (
              <button
                key={m}
                className={`${styles.modeBtn} ${angleMode === m ? styles.modeActive : ''}`}
                onClick={() => setAngleMode(m)}
                type="button"
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        {/* Display */}
        <Display
          displayValue={displayValue}
          exprLabel={exprLabel}
          angleMode={angleMode}
          isInverse={isInverse}
          hasMemory={hasMemory}
          flashKey={flashKey}
        />

        {/* Memory row */}
        <div className={styles.memRow}>
          <CalcButton label="MC"  onClick={memClear}  variant="memory" />
          <CalcButton label="MR"  onClick={memRecall} variant="memory" />
          <CalcButton label="MS"  onClick={memStore}  variant="memory" />
          <CalcButton label="M+"  onClick={memAdd}    variant="memory" />
          <CalcButton label="M−"  onClick={memSub}    variant="memory" />
        </div>

        {/* Scientific row 1 */}
        <div className={styles.sciRow}>
          <CalcButton label={sinLabel}  onClick={() => applyFunction('sin')} variant="function" />
          <CalcButton label={cosLabel}  onClick={() => applyFunction('cos')} variant="function" />
          <CalcButton label={tanLabel}  onClick={() => applyFunction('tan')} variant="function" />
          <CalcButton label={logLabel}  onClick={() => applyFunction('log')} variant="function" />
          <CalcButton label={lnLabel}   onClick={() => applyFunction('ln')}  variant="function" />
        </div>

        {/* Scientific row 2 */}
        <div className={styles.sciRow}>
          <CalcButton label={sqrtLabel} onClick={() => applyFunction(isInverse ? 'sq' : 'sqrt')}  variant="function" />
          <CalcButton label={cbrtLabel} onClick={() => applyFunction(isInverse ? 'cube' : 'cbrt')} variant="function" />
          <CalcButton label="x²"  onClick={() => applyFunction('sq')}   variant="function" />
          <CalcButton label="xʸ"  onClick={appendPower}                 variant="function" />
          <CalcButton label="INV" onClick={() => setIsInverse(v => !v)} variant="function" active={isInverse} />
        </div>

        {/* Scientific row 3 */}
        <div className={styles.sciRow}>
          <CalcButton label="1/x" onClick={() => applyFunction('inv')} variant="function" />
          <CalcButton label="%"   onClick={() => applyFunction('pct')} variant="function" />
          <CalcButton label="|x|" onClick={() => applyFunction('abs')} variant="function" />
          <CalcButton label="π"   onClick={() => appendConstant('π')}  variant="function" />
          <CalcButton label="e"   onClick={() => appendConstant('e')}  variant="function" />
        </div>

        {/* Main grid */}
        <div className={styles.mainGrid}>
          {/* Row 1 */}
          <CalcButton label="AC"  onClick={allClear}         variant="clear" />
          <CalcButton label="CE"  onClick={clearEntry}       variant="clear" />
          <CalcButton label="⌫"   onClick={backspace}        variant="clear" />
          <CalcButton label="÷"   onClick={() => appendOperator('/')} variant="operator" />

          {/* Row 2 */}
          <CalcButton label="7" onClick={() => appendDigit('7')} />
          <CalcButton label="8" onClick={() => appendDigit('8')} />
          <CalcButton label="9" onClick={() => appendDigit('9')} />
          <CalcButton label="×" onClick={() => appendOperator('*')} variant="operator" />

          {/* Row 3 */}
          <CalcButton label="4" onClick={() => appendDigit('4')} />
          <CalcButton label="5" onClick={() => appendDigit('5')} />
          <CalcButton label="6" onClick={() => appendDigit('6')} />
          <CalcButton label="−" onClick={() => appendOperator('-')} variant="operator" />

          {/* Row 4 */}
          <CalcButton label="1" onClick={() => appendDigit('1')} />
          <CalcButton label="2" onClick={() => appendDigit('2')} />
          <CalcButton label="3" onClick={() => appendDigit('3')} />
          <CalcButton label="+" onClick={() => appendOperator('+')} variant="operator" />

          {/* Row 5 */}
          <CalcButton label="+/−" onClick={toggleSign} />
          <CalcButton label="0"   onClick={() => appendDigit('0')} />
          <CalcButton label="."   onClick={appendDecimal} />
          <CalcButton label="="   onClick={calculate} variant="equals" />
        </div>
      </div>
    </div>
  )
}
