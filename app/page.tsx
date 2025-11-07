'use client'

import Hero from '@/components/Hero'
import SectionHeader from '@/components/SectionHeader'
import CardGrid from '@/components/CardGrid'
import StatisticCounter from '@/components/StatisticCounter'
import SectionWrapper from '@/components/SectionWrapper'
import { motion } from 'framer-motion'
import { FiShield, FiUsers, FiTrendingUp, FiHome, FiLock, FiDroplet } from 'react-icons/fi'
import { FaLeaf } from 'react-icons/fa'

const services = [
  {
    title: 'Integrated Facility Management',
    description: 'Comprehensive end-to-end facility management solutions tailored to your needs.',
    icon: <FiHome />,
  },
  {
    title: 'Security Services',
    description: 'Professional security guards and advanced surveillance systems for complete protection.',
    icon: <FiLock />,
  },
  {
    title: 'Housekeeping Services',
    description: 'Maintaining pristine environments with trained professionals and eco-friendly practices.',
    icon: <FiDroplet />,
  },
  {
    title: 'Landscaping',
    description: 'Creating and maintaining beautiful outdoor spaces that enhance your property value.',
    icon: <FaLeaf />,
  },
  {
    title: 'Pest Control',
    description: 'Effective pest management solutions ensuring safe and healthy environments.',
    icon: <FiShield />,
  },
  {
    title: 'Deep Cleaning',
    description: 'Thorough deep cleaning services for offices, hospitals, and commercial spaces.',
    icon: <FiTrendingUp />,
  },
]

const whyChooseUs = [
  {
    title: 'Technology & Innovation',
    description: 'Seamless automated systems with end-to-end visibility on reporting and billing. Cloud-based management systems ensuring highest efficiency and environmental consciousness.',
    icon: <FiTrendingUp />,
  },
  {
    title: 'Our People',
    description: 'Regular training sessions, language development, and higher vetting standards. Smarter workforce allocation with improved personal presentation and professional appearance.',
    icon: <FiUsers />,
  },
  {
    title: 'Transparency',
    description: 'Performance improvement based on client feedback. Continuous monthly reviews, face-to-face interactions, and clear communication of certifications and achievements.',
    icon: <FiShield />,
  },
]

export default function HomePage() {
  return (
    <main className="pt-20">
      <Hero
        headline="A Solution-Oriented Facility & Workforce Management Partner"
        subheadline="15+ Years • 200+ Projects • 3000+ Trained Professionals"
      />

      <SectionWrapper className="bg-white">
        <SectionHeader
          title="Our Premium Services"
          subtitle="One company, many solutions. We deliver high-quality, value-for-money services that are customer-focused, cost-effective, and best in class."
          centered
        />
        <CardGrid cards={services} columns={3} />
      </SectionWrapper>

      <SectionWrapper className="bg-[#F7F9FA]">
        <SectionHeader
          title="What Makes Us Different"
          subtitle="Three pillars that set us apart in the facility management industry"
          centered
        />
        <CardGrid cards={whyChooseUs} columns={3} />
      </SectionWrapper>

      <SectionWrapper className="bg-white">
        <SectionHeader
          title="Our Track Record"
          subtitle="Numbers that speak for our commitment to excellence"
          centered
        />
        <StatisticCounter
          stats={[
            { value: '15', suffix: '+', label: 'Years of Experience' },
            { value: '200', suffix: '+', label: 'Projects Completed' },
            { value: '3000', suffix: '+', label: 'Trained Professionals' },
          ]}
        />
      </SectionWrapper>

      <SectionWrapper className="relative overflow-hidden !px-0">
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
            className="absolute top-10 right-10 w-48 h-48 border-2 border-white/20 rounded-full"
            animate={{ rotate: 360, scale: [1, 1.2, 1] }}
            transition={{ rotate: { duration: 20, repeat: Infinity, ease: 'linear' }, scale: { duration: 4, repeat: Infinity } }}
          />
          <motion.div
            className="absolute bottom-10 left-10 w-56 h-56 border-2 border-white/20 rounded-full"
            animate={{ rotate: -360, scale: [1, 0.8, 1] }}
            transition={{ rotate: { duration: 25, repeat: Infinity, ease: 'linear' }, scale: { duration: 5, repeat: Infinity } }}
          />
          
          <motion.div
            className="absolute top-1/4 left-1/4 w-32 h-32 bg-[#06B981]/30 rounded-full blur-3xl"
            animate={{ x: [0, 100, 0], y: [0, -50, 0], scale: [1, 1.5, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-[#8B5CF6]/30 rounded-full blur-3xl"
            animate={{ x: [0, -80, 0], y: [0, 60, 0], scale: [1, 1.3, 1] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          />
          
          <div className="absolute inset-0 opacity-10">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="hexagons-cta" x="0" y="0" width="100" height="86.6" patternUnits="userSpaceOnUse">
                  <polygon points="50,0 93.3,25 93.3,75 50,100 6.7,75 6.7,25" fill="none" stroke="white" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#hexagons-cta)" />
            </svg>
          </div>
        </div>

        <div className="relative z-10 text-center max-w-4xl mx-auto w-full py-20">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white"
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
              Ready to Transform Your
            </motion.span>
            <motion.span
              className="block bg-gradient-to-r from-white via-[#8B5CF6] to-white bg-clip-text text-transparent"
              animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
              style={{ backgroundSize: '200% 200%' }}
            >
              Facility Management?
            </motion.span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl mb-10 text-white/90 backdrop-blur-sm max-w-2xl mx-auto"
          >
            Partner with PHGS Services for professional, reliable, and innovative solutions.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-[#0A4B78] px-8 py-4 rounded-lg font-semibold hover:bg-white/90 transition-all shadow-xl backdrop-blur-sm border border-white/20 flex items-center justify-center space-x-2"
            >
              <span>Get a Quote</span>
            </motion.a>
            <motion.a
              href="https://wa.me/919941711116"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-[#06B981] to-[#8B5CF6] text-white px-8 py-4 rounded-lg font-semibold hover:shadow-xl transition-all shadow-lg backdrop-blur-sm border border-white/20 flex items-center justify-center space-x-2"
            >
              <span>Contact Us</span>
            </motion.a>
          </motion.div>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '150px' }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.6 }}
            className="h-1 bg-gradient-to-r from-[#06B981] via-white to-[#8B5CF6] mx-auto mt-10 rounded-full shadow-lg shadow-[#06B981]/50"
          />
        </div>
      </SectionWrapper>
    </main>
  )
}
