'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface Card {
  title: string
  description: string
  icon?: ReactNode
}

interface CardGridProps {
  cards: Card[]
  columns?: 2 | 3 | 4
}

export default function CardGrid({ cards, columns = 3 }: CardGridProps) {
  const gridCols = {
    2: 'md:grid-cols-2',
    3: 'md:grid-cols-3',
    4: 'md:grid-cols-4',
  }

  return (
    <div className={`grid grid-cols-1 ${gridCols[columns]} gap-6 lg:gap-8`}>
      {cards.map((card, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-100"
        >
          {card.icon && (
            <div className="text-[#06B981] mb-4 text-4xl">{card.icon}</div>
          )}
          <h3 className="text-xl font-semibold text-[#0A4B78] mb-3">
            {card.title}
          </h3>
          <p className="text-[#444444] leading-relaxed">{card.description}</p>
        </motion.div>
      ))}
    </div>
  )
}

