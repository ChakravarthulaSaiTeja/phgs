'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'

interface Statistic {
  value: string
  label: string
  suffix?: string
}

interface StatisticCounterProps {
  stats: Statistic[]
}

export default function StatisticCounter({ stats }: StatisticCounterProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const [counts, setCounts] = useState(stats.map(() => 0))

  useEffect(() => {
    if (!isInView) return

    const timers = stats.map((stat, index) => {
      const numericValue = parseInt(stat.value.replace(/\D/g, ''))
      if (isNaN(numericValue)) return null

      const duration = 2000
      const steps = 60
      const increment = numericValue / steps
      let current = 0

      const timer = setInterval(() => {
        current += increment
        if (current >= numericValue) {
          current = numericValue
          clearInterval(timer)
        }
        setCounts((prev) => {
          const newCounts = [...prev]
          newCounts[index] = Math.floor(current)
          return newCounts
        })
      }, duration / steps)

      return timer
    })

    return () => {
      timers.forEach((timer) => timer && clearInterval(timer))
    }
  }, [isInView, stats])

  return (
    <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {stats.map((stat, index) => {
        const numericValue = parseInt(stat.value.replace(/\D/g, ''))
        const displayValue = !isNaN(numericValue) ? counts[index] : stat.value

        return (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="text-center"
          >
            <div className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-[#0A4B78] to-[#06B981] bg-clip-text text-transparent mb-2">
              {displayValue}
              {stat.suffix && <span className="text-3xl">{stat.suffix}</span>}
            </div>
            <div className="text-lg text-[#444444] font-medium">{stat.label}</div>
          </motion.div>
        )
      })}
    </div>
  )
}

