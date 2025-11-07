'use client'

import { motion } from 'framer-motion'
import type { ReactNode, ComponentPropsWithoutRef } from 'react'

interface SectionWrapperProps extends ComponentPropsWithoutRef<'section'> {
  children: ReactNode
  className?: string
}

export default function SectionWrapper({ children, className = '', ...props }: SectionWrapperProps) {
  const hasNoPadding = className.includes('!px-0')
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6 }}
      className={`py-16 md:py-24 ${className}`}
      {...(props as any)}
    >
      <div className={`max-w-7xl mx-auto ${hasNoPadding ? '' : 'px-4 sm:px-6 lg:px-8'}`}>
        {children}
      </div>
    </motion.section>
  )
}

