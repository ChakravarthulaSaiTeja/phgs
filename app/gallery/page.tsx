'use client'

import SectionWrapper from '@/components/SectionWrapper'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { useState } from 'react'

// Gallery images - using hero images and repeating them to fill the gallery
const galleryImages = [
  { src: '/images/hero-1.jpg', alt: 'PHGS Services Team - Four professionals in purple uniforms' },
  { src: '/images/hero-2.jpg', alt: 'PHGS Services - Professional cleaning service' },
  { src: '/images/hero-3.jpg', alt: 'PHGS Services - Reception and customer service' },
  { src: '/images/hero-4.jpg', alt: 'PHGS Services Team - Staff in purple polo shirts' },
  // Repeat images to fill the gallery
  { src: '/images/hero-1.jpg', alt: 'PHGS Services Team - Four professionals in purple uniforms' },
  { src: '/images/hero-2.jpg', alt: 'PHGS Services - Professional cleaning service' },
  { src: '/images/hero-3.jpg', alt: 'PHGS Services - Reception and customer service' },
  { src: '/images/hero-4.jpg', alt: 'PHGS Services Team - Staff in purple polo shirts' },
  { src: '/images/hero-1.jpg', alt: 'PHGS Services Team - Four professionals in purple uniforms' },
  { src: '/images/hero-2.jpg', alt: 'PHGS Services - Professional cleaning service' },
  { src: '/images/hero-3.jpg', alt: 'PHGS Services - Reception and customer service' },
  { src: '/images/hero-4.jpg', alt: 'PHGS Services Team - Staff in purple polo shirts' },
]

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  return (
    <main className="pt-20 overflow-hidden">
      {/* Futuristic Hero Section */}
      <SectionWrapper className="relative min-h-[70vh] flex items-center !px-0 overflow-hidden">
        <div className="absolute inset-0">
          <motion.div
            className="absolute inset-0"
            animate={{
              background: [
                'linear-gradient(135deg, #0A4B78 0%, #8B5CF6 50%, #06B981 100%)',
                'linear-gradient(225deg, #06B981 0%, #0A4B78 50%, #8B5CF6 100%)',
                'linear-gradient(315deg, #8B5CF6 0%, #06B981 50%, #0A4B78 100%)',
                'linear-gradient(135deg, #0A4B78 0%, #8B5CF6 50%, #06B981 100%)',
              ],
            }}
            transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
          />
          
          <motion.div
            className="absolute top-20 right-20 w-64 h-64 border-2 border-white/20 rounded-full"
            animate={{ rotate: 360, scale: [1, 1.2, 1] }}
            transition={{ rotate: { duration: 20, repeat: Infinity, ease: 'linear' }, scale: { duration: 4, repeat: Infinity } }}
          />
          <motion.div
            className="absolute bottom-20 left-20 w-80 h-80 border-2 border-white/20 rounded-full"
            animate={{ rotate: -360, scale: [1, 0.8, 1] }}
            transition={{ rotate: { duration: 25, repeat: Infinity, ease: 'linear' }, scale: { duration: 5, repeat: Infinity } }}
          />
          
          <div className="absolute inset-0 opacity-10">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="hexagons-gallery" x="0" y="0" width="100" height="86.6" patternUnits="userSpaceOnUse">
                  <polygon points="50,0 93.3,25 93.3,75 50,100 6.7,75 6.7,25" fill="none" stroke="white" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#hexagons-gallery)" />
            </svg>
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-7xl lg:text-8xl font-bold mb-6 text-white leading-tight"
          >
            <motion.span
              className="block"
              animate={{
                textShadow: [
                  '0 0 20px rgba(255,255,255,0.5)',
                  '0 0 40px rgba(6,185,129,0.5)',
                  '0 0 20px rgba(255,255,255,0.5)',
                ],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Our Gallery
            </motion.span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto backdrop-blur-sm"
          >
            Showcasing our team, services, and commitment to excellence
          </motion.p>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '150px' }}
            transition={{ duration: 1, delay: 0.5 }}
            className="h-1 bg-gradient-to-r from-[#06B981] via-white to-[#8B5CF6] mx-auto mt-8 rounded-full shadow-lg shadow-[#06B981]/50"
          />
        </div>
      </SectionWrapper>

      {/* Gallery Grid */}
      <SectionWrapper className="bg-gradient-to-b from-white to-[#F7F9FA]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-[#0A4B78]">Photo</span>{' '}
              <span className="bg-gradient-to-r from-[#8B5CF6] to-[#06B981] bg-clip-text text-transparent">Gallery</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#0A4B78] via-[#8B5CF6] to-[#06B981] mx-auto rounded-full mb-6"></div>
            <p className="text-lg text-[#444444] max-w-2xl mx-auto">
              A glimpse into our professional operations and dedicated team
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {galleryImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -8, transition: { duration: 0.3 } }}
                className="group relative aspect-square overflow-hidden rounded-2xl cursor-pointer"
                onClick={() => setSelectedImage(index)}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#0A4B78]/20 via-[#8B5CF6]/20 to-[#06B981]/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
                <div className="relative w-full h-full">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover rounded-2xl transition-transform duration-300 group-hover:scale-110"
                    onError={(e) => {
                      // Fallback gradient if image not found
                      const target = e.currentTarget as HTMLImageElement
                      target.style.display = 'none'
                      const parent = target.parentElement
                      if (parent) {
                        parent.innerHTML = `
                          <div class="w-full h-full bg-gradient-to-br from-[#0A4B78] via-[#8B5CF6] to-[#06B981] flex items-center justify-center rounded-2xl">
                            <span class="text-white text-sm font-medium">${image.alt}</span>
                          </div>
                        `
                      }
                    }}
                  />
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 rounded-2xl z-20" />
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-2xl z-30">
                  <p className="text-white text-sm font-medium">{image.alt}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Image Modal */}
      {selectedImage !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="relative max-w-5xl max-h-[90vh] w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 z-10 bg-white/10 backdrop-blur-md text-white p-2 rounded-full hover:bg-white/20 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="relative w-full aspect-video">
              <Image
                src={galleryImages[selectedImage].src}
                alt={galleryImages[selectedImage].alt}
                fill
                className="object-contain rounded-lg"
                onError={(e) => {
                  const target = e.currentTarget as HTMLImageElement
                  target.style.display = 'none'
                }}
              />
            </div>
            <p className="text-white text-center mt-4 text-lg">{galleryImages[selectedImage].alt}</p>
            
            {/* Navigation arrows */}
            <button
              onClick={(e) => {
                e.stopPropagation()
                setSelectedImage((selectedImage - 1 + galleryImages.length) % galleryImages.length)
              }}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-md text-white p-3 rounded-full hover:bg-white/20 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                setSelectedImage((selectedImage + 1) % galleryImages.length)
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-md text-white p-3 rounded-full hover:bg-white/20 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </motion.div>
        </motion.div>
      )}
    </main>
  )
}
