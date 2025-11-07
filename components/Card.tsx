'use client'

import { motion } from 'framer-motion'
import { ReactNode, HTMLAttributes } from 'react'

interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  children: ReactNode
  delay?: number
}

export default function Card({ children, className = '', delay = 0, ...props }: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className={`glass-card p-6 ${className}`}
      {...(props as any)}
    >
      {children}
    </motion.div>
  )
}

