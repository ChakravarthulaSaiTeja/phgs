'use client'

import SectionWrapper from '@/components/SectionWrapper'
import { motion } from 'framer-motion'
import { FiArrowRight } from 'react-icons/fi'

const values = [
  {
    text: "Our word will be our bond... honesty and integrity our way of doing business.",
    bgColor: 'bg-[#0A4B78]',
    textColor: 'text-white',
    hasArrow: true,
    gradient: 'linear-gradient(135deg, rgba(10, 75, 120, 0.2) 0%, rgba(139, 92, 246, 0.3) 50%, rgba(10, 75, 120, 0.2) 100%)',
  },
  {
    text: "We will do the right thing because it is the right thing to do.",
    bgColor: 'bg-white',
    textColor: 'text-[#0A0A0A]',
    hasArrow: false,
    gradient: 'linear-gradient(135deg, rgba(139, 92, 246, 0.05) 0%, rgba(10, 75, 120, 0.1) 50%, rgba(6, 185, 129, 0.05) 100%)',
  },
  {
    text: 'We will be "mission impossible" oriented, overcoming any obstacle preventing us from doing what needs to be done.',
    bgColor: 'bg-white',
    textColor: 'text-[#0A0A0A]',
    hasArrow: false,
    gradient: 'linear-gradient(135deg, rgba(6, 185, 129, 0.05) 0%, rgba(139, 92, 246, 0.1) 50%, rgba(10, 75, 120, 0.05) 100%)',
  },
  {
    text: "Dedication and hard work will be our hallmarks.",
    bgColor: 'bg-white',
    textColor: 'text-[#0A0A0A]',
    hasArrow: false,
    gradient: 'linear-gradient(135deg, rgba(139, 92, 246, 0.08) 0%, rgba(6, 185, 129, 0.12) 50%, rgba(10, 75, 120, 0.08) 100%)',
  },
]

export default function AboutPage() {
  return (
    <main className="pt-20">
      <SectionWrapper className="bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-16"
          >
            <h1 className="text-6xl md:text-7xl font-bold mb-8">
              <span className="text-[#0A4B78]">ABOUT</span>{' '}
              <span className="text-[#8B5CF6]">US</span>
            </h1>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ 
                  scale: 1.05, 
                  y: -8,
                  transition: { duration: 0.3 }
                }}
                className={`${value.bgColor} ${value.textColor} rounded-2xl p-8 shadow-lg relative overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-2xl`}
              >
                {/* Animated Background */}
                <div
                  className="absolute inset-0 rounded-2xl animate-gradient-shift"
                  style={{
                    background: value.gradient,
                    backgroundSize: '200% 200%',
                  }}
                />
                
                {value.bgColor === 'bg-[#0A4B78]' && (
                  <motion.div 
                    className="absolute inset-0 opacity-10"
                    animate={{
                      scale: [1, 1.1, 1],
                      opacity: [0.1, 0.15, 0.1],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-6xl font-bold text-white">PHGS</span>
                    </div>
                  </motion.div>
                )}
                
                <p className="text-lg font-medium leading-relaxed relative z-10">
                  {value.text}
                </p>
                {value.hasArrow && (
                  <motion.div 
                    className="mt-6 flex items-center relative z-10"
                    whileHover={{ x: 10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="w-12 h-0.5 bg-white"></div>
                    <FiArrowRight className="ml-2 text-white" size={24} />
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Innovation Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-6xl mx-auto mb-24"
          >
            <div className="bg-gradient-to-br from-[#0A4B78]/5 via-[#8B5CF6]/5 to-[#06B981]/5 rounded-3xl p-8 md:p-12 border border-[#0A4B78]/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#8B5CF6]/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#0A4B78]/10 rounded-full blur-3xl -ml-32 -mb-32"></div>
              <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-[#06B981]/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
              
              <div className="relative z-10">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="flex items-center justify-center mb-6"
                >
                  <div className="w-16 h-1 bg-gradient-to-r from-[#0A4B78] via-[#8B5CF6] to-[#06B981] rounded-full"></div>
                  <span className="mx-4 text-[#8B5CF6] font-semibold text-sm uppercase tracking-wider">Innovation & Sustainability</span>
                  <div className="w-16 h-1 bg-gradient-to-r from-[#06B981] via-[#8B5CF6] to-[#0A4B78] rounded-full"></div>
                </motion.div>
                
                <p className="text-xl md:text-2xl text-[#0A0A0A] leading-relaxed text-center font-light max-w-4xl mx-auto">
                  We at <span className="font-semibold text-[#0A4B78]">PHGS Services</span> evolve with time, bringing in all the new technological innovations and employ state-of-the-art management, operations and execution systems which are all cloud-based. We work with our clients to reduce their carbon footprint and encourage adoption of environment-friendly processes, methodologies and recommend the use of environment-friendly products and chemicals in all our operations.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Our Story Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-6xl mx-auto mb-16"
          >
            <div className="text-center mb-12">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-5xl md:text-6xl font-bold mb-4"
              >
                <span className="text-[#0A4B78]">Our</span>{' '}
                <span className="text-[#8B5CF6]">Story</span>
              </motion.h2>
              <div className="w-24 h-1 bg-gradient-to-r from-[#0A4B78] via-[#8B5CF6] to-[#06B981] mx-auto rounded-full"></div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 items-start">
              {/* Left Column - Origin */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex items-start space-x-4 mb-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-[#0A4B78] via-[#8B5CF6] to-[#06B981] rounded-xl flex items-center justify-center">
                    <span className="text-white font-bold text-xl">2007</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-[#0A4B78] mb-2">The Beginning</h3>
                    <div className="w-12 h-0.5 bg-gradient-to-r from-[#8B5CF6] to-[#06B981]"></div>
                  </div>
                </div>
                <p className="text-lg text-[#444444] leading-relaxed">
                  PHGS Services saw its origin at the port city of <span className="font-semibold text-[#0A4B78]">Vishakhapatnam</span>, where quality facilities service was desired by all sectors. In 2007, our Chairman identified this market demand and hence began the Pan India growth of PHGS Services.
                </p>
              </motion.div>

              {/* Right Column - Growth */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="bg-gradient-to-br from-[#0A4B78] via-[#8B5CF6] to-[#06B981] rounded-2xl p-8 shadow-lg text-white hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex items-start space-x-4 mb-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/30">
                    <span className="text-white font-bold text-xl">→</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2">Our Growth</h3>
                    <div className="w-12 h-0.5 bg-white/80"></div>
                  </div>
                </div>
                <p className="text-lg leading-relaxed text-white/95">
                  We had a humble beginning with <span className="font-bold">10 employees</span> which sprawled into over <span className="font-bold">3000+ employees</span> deployed over multiple sectors, services and client profiles. Currently, we operate over <span className="font-bold">200+ organizations</span> spread across four states (Andhra Pradesh, Telangana, Karnataka and Maharashtra) in both the private and public sector (State and Central Gov).
                </p>
              </motion.div>
            </div>

            {/* Stats Grid */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12"
            >
              {[
                { number: '15+', label: 'Years of Excellence' },
                { number: '3000+', label: 'Trained Professionals' },
                { number: '200+', label: 'Active Projects' },
                { number: '4', label: 'States Coverage' },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  className="bg-white rounded-xl p-6 text-center border border-gray-100 hover:border-[#8B5CF6]/50 hover:shadow-lg transition-all duration-300"
                >
                  <div className="text-4xl font-bold bg-gradient-to-r from-[#0A4B78] via-[#8B5CF6] to-[#06B981] bg-clip-text text-transparent mb-2">
                    {stat.number}
                  </div>
                  <div className="text-sm text-[#444444] font-medium">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </SectionWrapper>
    </main>
  )
}
