import { animate } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { formatNumber } from '../lib/format'

interface AnimatedNumberProps {
  value: number
}

/**
 * Плавно "прокручивает" число к новому значению вместо мгновенной
 * подмены текста — так пользователь визуально замечает, что итог
 * действительно обновился от его последнего действия, а не теряется
 * среди остального текста сметы.
 */
export function AnimatedNumber({ value }: AnimatedNumberProps) {
  const [display, setDisplay] = useState(value)
  const previousValue = useRef(value)

  useEffect(() => {
    const controls = animate(previousValue.current, value, {
      duration: 0.4,
      ease: 'easeOut',
      onUpdate: setDisplay,
    })
    previousValue.current = value
    return () => controls.stop()
  }, [value])

  return <>{formatNumber(display)}</>
}
