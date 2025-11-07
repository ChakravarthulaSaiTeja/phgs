'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface Card {
  title: string
  description: string
  icon?: ReactNode
  gradient?: string
}

interface CardGridProps {
  cards: Card[]
  columns?: 2 | 3 | 4
}

// Unique gradient backgrounds for each card
const cardGradients = [
  'linear-gradient(135deg, #0A4B78 0%, #1E6FA3 100%)',
  'linear-gradient(135deg, #06B981 0%, #0A9D6E 100%)',
  'linear-gradient(135deg, #8B5CF6 0%, #6D3FD8 100%)',
  'linear-gradient(135deg, #0A4B78 0%, #8B5CF6 100%)',
  'linear-gradient(135deg, #06B981 0%, #0A4B78 100%)',
  'linear-gradient(135deg, #8B5CF6 0%, #06B981 100%)',
]

export default function CardGrid({ cards, columns = 3 }: CardGridProps) {
  const gridCols = {
    2: 'md:grid-cols-2',
    3: 'md:grid-cols-3',
    4: 'md:grid-cols-4',
  }

  return (
    <div className={`grid grid-cols-1 ${gridCols[columns]} gap-6 lg:gap-8`}>
      {cards.map((card, index) => {
        const gradient = card.gradient || cardGradients[index % cardGradients.length]
        
        return (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -8, scale: 1.02 }}
            className="relative rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all overflow-hidden group cursor-pointer"
          >
            {/* Base gradient background */}
            <div
              className="absolute inset-0 rounded-2xl"
              style={{ background: gradient }}
            />
            
            {/* Animated overlay gradient */}
            <motion.div
              className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                background: `linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 50%, rgba(255,255,255,0.1) 100%)`,
                backgroundSize: '200% 200%',
              }}
              animate={{
                backgroundPosition: ['0% 0%', '200% 200%', '0% 0%'],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
            
            {/* Decorative pattern overlay */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{
                backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.3) 1px, transparent 0)`,
                backgroundSize: '30px 30px',
              }}></div>
            </div>
            
            {/* Animated glow effect on hover */}
            <motion.div
              className="absolute inset-0 bg-white/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              animate={{
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            
            {/* Floating orbs */}
            <motion.div
              className="absolute top-4 right-4 w-20 h-20 bg-white/10 rounded-full blur-xl"
              animate={{
                x: [0, 10, 0],
                y: [0, -10, 0],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            <motion.div
              className="absolute bottom-4 left-4 w-16 h-16 bg-white/10 rounded-full blur-xl"
              animate={{
                x: [0, -8, 0],
                y: [0, 8, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 0.5,
              }}
            />
            
            {/* Content */}
            <div className="relative z-10">
              {card.icon && (
                <motion.div
                  className="text-white mb-4 text-4xl"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  {card.icon}
                </motion.div>
              )}
              <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-white group-hover:via-white/90 group-hover:to-white group-hover:bg-clip-text transition-all duration-300">
                {card.title}
              </h3>
              <p className="text-white/90 leading-relaxed">{card.description}</p>
            </div>
            
            {/* Bottom accent line */}
            <motion.div
              className="absolute bottom-0 left-0 right-0 h-1 bg-white/30 rounded-b-2xl"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
            />
          </motion.div>
        )
      })}
    </div>
  )
}

