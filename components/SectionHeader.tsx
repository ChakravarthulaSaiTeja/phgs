'use client'

import { motion } from 'framer-motion'

interface SectionHeaderProps {
  title: string
  subtitle?: string
  centered?: boolean
}

export default function SectionHeader({ title, subtitle, centered = false }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={centered ? 'text-center max-w-3xl mx-auto mb-12' : 'mb-12'}
    >
      <h2 className="text-4xl md:text-5xl font-bold text-[#0A4B78] mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-lg text-[#444444] leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}

