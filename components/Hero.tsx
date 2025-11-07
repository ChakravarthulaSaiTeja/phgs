'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { FaWhatsapp } from 'react-icons/fa'
import { FiArrowRight } from 'react-icons/fi'

interface HeroProps {
  headline: string
  subheadline: string
  primaryCTA?: { label: string; href: string }
  secondaryCTA?: { label: string; href: string }
}

const heroImages = [
  '/images/hero-1.jpg', // Four men in purple PHGS Service shirts
  '/images/hero-2.jpg', // Person cleaning in purple uniform
  '/images/hero-3.jpg', // Woman at reception counter
  '/images/hero-4.jpg', // Four individuals in purple polo shirts
]

export default function Hero({
  headline,
  subheadline,
  primaryCTA = { label: 'Get a Quote', href: '/contact' },
  secondaryCTA = { label: 'WhatsApp', href: 'https://wa.me/919941711116' },
}: HeroProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length)
    }, 5000) // Change image every 5 seconds

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center text-white overflow-hidden">
      {/* Background Images Carousel */}
      <div className="absolute inset-0">
        {heroImages.map((src, index) => (
          <motion.div
            key={index}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{
              opacity: index === currentImageIndex ? 1 : 0,
            }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
          >
            <Image
              src={src}
              alt={`PHGS Services Team ${index + 1}`}
              fill
              className="object-cover"
              priority={index === 0}
              quality={90}
              onError={(e) => {
                // Fallback: hide image if not found
                e.currentTarget.style.display = 'none'
              }}
            />
          </motion.div>
        ))}
        {/* Gradient overlay for text readability - reduced opacity */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A4B78]/40 via-[#0A4B78]/30 to-[#06B981]/40" />
        <div className="absolute inset-0 bg-black/10" />
      </div>

      {/* Fallback gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A4B78] via-[#0A4B78] to-[#06B981] -z-10" />

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center w-full z-10">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-white drop-shadow-lg"
        >
          {headline}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl md:text-2xl text-white/95 mb-10 max-w-3xl mx-auto drop-shadow-md"
        >
          {subheadline}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link
            href={primaryCTA.href}
            className="bg-white text-[#0A4B78] px-8 py-4 rounded-lg font-semibold hover:bg-white/90 transition-all flex items-center space-x-2 shadow-xl hover:scale-105 transform"
          >
            <span>{primaryCTA.label}</span>
            <FiArrowRight />
          </Link>
          <Link
            href={secondaryCTA.href}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#06B981] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#06B981]/90 transition-all flex items-center space-x-2 shadow-xl hover:scale-105 transform"
          >
            <FaWhatsapp size={20} />
            <span>{secondaryCTA.label}</span>
          </Link>
        </motion.div>
      </div>

      {/* Image indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex space-x-2">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentImageIndex(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === currentImageIndex
                ? 'w-8 bg-white'
                : 'w-2 bg-white/50 hover:bg-white/75'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
