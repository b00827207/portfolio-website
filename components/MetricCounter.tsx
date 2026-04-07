'use client'

import { useEffect, useRef, useState } from 'react'
import { useInView } from 'react-intersection-observer'

interface MetricCounterProps {
  value: string | number
  label: string
  desc?: string
  size?: 'sm' | 'md' | 'lg'
}

export function MetricCounter({ value, label, desc, size = 'md' }: MetricCounterProps) {
  const [displayValue, setDisplayValue] = useState(value)
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })
  const hasAnimated = useRef(false)

  useEffect(() => {
    if (!inView || hasAnimated.current) return
    hasAnimated.current = true

    // Extract numeric value
    const numericValue = parseInt(String(value).replace(/[^\d]/g, ''), 10)
    if (isNaN(numericValue)) return

    // Animate from 0 to numeric value
    let current = 0
    const increment = Math.ceil(numericValue / 60) // Animate over ~60 frames
    const interval = setInterval(() => {
      current += increment
      if (current >= numericValue) {
        setDisplayValue(value)
        clearInterval(interval)
      } else {
        // Reconstruct the value with prefix/suffix
        const prefix = String(value).match(/^[^\d]*/)?.[0] || ''
        const suffix = String(value).match(/[^\d]*$/)?.[0] || ''
        setDisplayValue(`${prefix}${current}${suffix}`)
      }
    }, 16)

    return () => clearInterval(interval)
  }, [inView, value])

  const sizeClasses = {
    sm: 'text-xl md:text-2xl',
    md: 'text-3xl md:text-4xl',
    lg: 'text-4xl md:text-5xl',
  }

  return (
    <div ref={ref} className="flex flex-col items-center md:items-start gap-2 md:gap-3">
      <div className={`${sizeClasses[size]} font-mono font-bold text-editorial-accent`}>
        {displayValue}
      </div>
      <div className="text-base md:text-lg font-semibold text-editorial-text">{label}</div>
      {desc && <div className="text-sm text-editorial-text-secondary">{desc}</div>}
    </div>
  )
}
