import { useState, useCallback, useEffect } from 'react'

function toRadians(value, mode) {
  if (mode === 'deg') return value * (Math.PI / 180)
  if (mode === 'grad') return value * (Math.PI / 200)
  return value
}

function fromRadians(value, mode) {
  if (mode === 'deg') return value * (180 / Math.PI)
  if (mode === 'grad') return value * (200 / Math.PI)
  return value
}

function parseExpression(expr) {
  const safe = expr
    .replace(/π/g, String(Math.PI))
    .replace(/\be\b/g, String(Math.E))
    .replace(/\^/g, '**')
  // eslint-disable-next-line no-new-func
  return Function('"use strict"; return (' + safe + ')')()
}

function formatResult(num) {
  if (!isFinite(num)) return 'Error'
  if (isNaN(num)) return 'Error'
  const abs = Math.abs(num)
  if (abs !== 0 && (abs >= 1e15 || abs < 1e-10)) {
    return num.toExponential(6).replace(/\.?0+e/, 'e')
  }
  const fixed = parseFloat(num.toFixed(10))
  return String(fixed)
}

export function useCalculator() {
  const [expression, setExpression] = useState('')
  const [displayValue, setDisplayValue] = useState('0')
  const [exprLabel, setExprLabel] = useState('')
  const [angleMode, setAngleMode] = useState('deg')
  const [isInverse, setIsInverse] = useState(false)
  const [memory, setMemory] = useState(0)
  const [hasMemory, setHasMemory] = useState(false)
  const [newNumber, setNewNumber] = useState(true)
  const [justCalculated, setJustCalculated] = useState(false)
  const [lastResult, setLastResult] = useState(null)
  const [flashKey, setFlashKey] = useState(0)

  const flash = () => setFlashKey(k => k + 1)

  const appendDigit = useCallback((digit) => {
    setExpression(prev => {
      let next
      if (newNumber || justCalculated) {
        next = digit
        setNewNumber(false)
        setJustCalculated(false)
        setExprLabel('')
      } else {
        next = prev + digit
      }
      try { setDisplayValue(String(parseFloat(String(parseExpression(next))))) } catch { setDisplayValue(next) }
      return next
    })
  }, [newNumber, justCalculated])

  const appendDecimal = useCallback(() => {
    setExpression(prev => {
      let base = (newNumber || justCalculated) ? '0' : prev
      const parts = base.split(/[+\-*/^]/)
      const last = parts[parts.length - 1]
      if (last.includes('.')) return prev
      const next = base + '.'
      setNewNumber(false)
      setJustCalculated(false)
      setDisplayValue(next.split(/[+\-*/^]/).pop())
      return next
    })
  }, [newNumber, justCalculated])

  const appendOperator = useCallback((op) => {
    setExpression(prev => {
      let base = prev
      if (justCalculated && lastResult !== null) base = String(lastResult)
      if (base === '') base = '0'
      if (/[+\-*/^]$/.test(base)) base = base.slice(0, -1)
      const next = base + op
      setJustCalculated(false)
      setNewNumber(false)
      setDisplayValue(op)
      return next
    })
  }, [justCalculated, lastResult])

  const appendConstant = useCallback((constant) => {
    const val = constant === 'π' ? Math.PI : Math.E
    const label = constant
    setExpression(prev => {
      const next = (newNumber || justCalculated) ? label : prev + label
      setNewNumber(false)
      setJustCalculated(false)
      setDisplayValue(formatResult(val))
      return next
    })
  }, [newNumber, justCalculated])

  const applyFunction = useCallback((fn) => {
    let current = 0
    try {
      current = expression !== '' ? parseExpression(expression) : (lastResult ?? 0)
    } catch { current = 0 }

    let result
    if (isInverse) {
      switch (fn) {
        case 'sin': result = fromRadians(Math.asin(current), angleMode); break
        case 'cos': result = fromRadians(Math.acos(current), angleMode); break
        case 'tan': result = fromRadians(Math.atan(current), angleMode); break
        case 'log': result = Math.pow(10, current); break
        case 'ln':  result = Math.exp(current); break
        case 'sqrt': result = current * current; break
        case 'cbrt': result = current * current * current; break
        default: result = current
      }
    } else {
      switch (fn) {
        case 'sin': result = Math.sin(toRadians(current, angleMode)); break
        case 'cos': result = Math.cos(toRadians(current, angleMode)); break
        case 'tan': result = Math.tan(toRadians(current, angleMode)); break
        case 'log': result = Math.log10(current); break
        case 'ln':  result = Math.log(current); break
        case 'sqrt': result = Math.sqrt(current); break
        case 'cbrt': result = Math.cbrt(current); break
        case 'sq':   result = current * current; break
        case 'cube': result = current * current * current; break
        case 'inv':  result = 1 / current; break
        case 'pct':  result = current / 100; break
        case 'abs':  result = Math.abs(current); break
        default: result = current
      }
    }

    const formatted = formatResult(result)
    setExprLabel(`${fn}(${formatResult(current)}) =`)
    setLastResult(result)
    setDisplayValue(formatted)
    setExpression(formatted)
    setNewNumber(true)
    setJustCalculated(false)
    flash()
  }, [expression, lastResult, isInverse, angleMode])

  const appendPower = useCallback(() => {
    appendOperator('^')
  }, [appendOperator])

  const toggleSign = useCallback(() => {
    setExpression(prev => {
      const next = prev.startsWith('-') ? prev.slice(1) : '-' + prev
      try { setDisplayValue(formatResult(parseExpression(next))) } catch { setDisplayValue(next) }
      return next
    })
  }, [])

  const calculate = useCallback(() => {
    if (expression === '') return
    try {
      const result = parseExpression(expression)
      const formatted = formatResult(result)
      setExprLabel(expression + ' =')
      setLastResult(result)
      setDisplayValue(formatted)
      setExpression(formatted)
      setJustCalculated(true)
      setNewNumber(true)
      flash()
    } catch {
      setDisplayValue('Error')
      setExpression('')
      setNewNumber(true)
    }
  }, [expression])

  const allClear = useCallback(() => {
    setExpression('')
    setDisplayValue('0')
    setExprLabel('')
    setLastResult(null)
    setNewNumber(true)
    setJustCalculated(false)
  }, [])

  const clearEntry = useCallback(() => {
    setExpression('')
    setDisplayValue('0')
    setNewNumber(true)
  }, [])

  const backspace = useCallback(() => {
    setExpression(prev => {
      if (justCalculated) return prev
      const next = prev.slice(0, -1)
      if (next === '') { setDisplayValue('0'); return '' }
      try { setDisplayValue(String(parseFloat(String(parseExpression(next))))) } catch { setDisplayValue(next.slice(-1)) }
      return next
    })
    setNewNumber(false)
  }, [justCalculated])

  const memClear  = useCallback(() => { setMemory(0); setHasMemory(false) }, [])
  const memRecall = useCallback(() => {
    const formatted = formatResult(memory)
    setExpression(formatted)
    setDisplayValue(formatted)
    setNewNumber(false)
    setJustCalculated(false)
  }, [memory])
  const memStore = useCallback(() => {
    try { const v = parseExpression(expression); setMemory(v); setHasMemory(true) } catch {}
  }, [expression])
  const memAdd = useCallback(() => {
    try { const v = parseExpression(expression); setMemory(m => { setHasMemory(true); return m + v }) } catch {}
  }, [expression])
  const memSub = useCallback(() => {
    try { const v = parseExpression(expression); setMemory(m => { setHasMemory(true); return m - v }) } catch {}
  }, [expression])

  // Keyboard support
  useEffect(() => {
    const handler = (e) => {
      if (e.key >= '0' && e.key <= '9') appendDigit(e.key)
      else if (e.key === '.') appendDecimal()
      else if (e.key === '+') appendOperator('+')
      else if (e.key === '-') appendOperator('-')
      else if (e.key === '*') appendOperator('*')
      else if (e.key === '/') { e.preventDefault(); appendOperator('/') }
      else if (e.key === '^') appendOperator('^')
      else if (e.key === 'Enter' || e.key === '=') calculate()
      else if (e.key === 'Backspace') backspace()
      else if (e.key === 'Escape') allClear()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [appendDigit, appendDecimal, appendOperator, calculate, backspace, allClear])

  return {
    expression,
    displayValue,
    exprLabel,
    angleMode,
    setAngleMode,
    isInverse,
    setIsInverse,
    memory,
    hasMemory,
    flashKey,
    appendDigit,
    appendDecimal,
    appendOperator,
    appendConstant,
    applyFunction,
    appendPower,
    toggleSign,
    calculate,
    allClear,
    clearEntry,
    backspace,
    memClear,
    memRecall,
    memStore,
    memAdd,
    memSub,
  }
}
