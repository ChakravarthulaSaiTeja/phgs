'use client'

import SectionWrapper from '@/components/SectionWrapper'
import SectionHeader from '@/components/SectionHeader'
import Card from '@/components/Card'
import { motion } from 'framer-motion'
import { FiHome, FiShield, FiDroplet, FiSettings, FiUsers, FiZap } from 'react-icons/fi'
import { FaLeaf, FaBug } from 'react-icons/fa'

const services = [
  {
    title: 'Integrated Facility Management',
    description: 'Complete end-to-end facility management services covering all aspects from operations to maintenance, ensuring seamless operations.',
    icon: <FiHome />,
    color: 'from-[#0A4B78] to-[#8B5CF6]',
  },
  {
    title: 'Soft FM Solutions',
    description: 'Comprehensive soft facility management including housekeeping, landscaping, pest control, and support services.',
    icon: <FiSettings />,
    color: 'from-[#8B5CF6] to-[#06B981]',
  },
  {
    title: 'Hard FM Solutions',
    description: 'Technical facility management including MEP, HVAC, electrical, plumbing, civil maintenance, and infrastructure management.',
    icon: <FiSettings />,
    color: 'from-[#06B981] to-[#0A4B78]',
  },
  {
    title: 'Security Services',
    description: 'Professional security guards, surveillance systems, access control, traffic management, and bouncer services.',
    icon: <FiShield />,
    color: 'from-[#0A4B78] to-[#06B981]',
  },
  {
    title: 'Housekeeping Services',
    description: 'Daily cleaning, deep cleaning, high-rise building façade cleaning, and specialized cleaning for hospitals and offices.',
    icon: <FiDroplet />,
    color: 'from-[#8B5CF6] to-[#0A4B78]',
  },
  {
    title: 'Landscaping & Horticulture',
    description: 'Garden maintenance, lawn care, horticulture services, and landscape design for commercial and residential properties.',
    icon: <FaLeaf />,
    color: 'from-[#06B981] to-[#8B5CF6]',
  },
  {
    title: 'Pest Control',
    description: 'Comprehensive pest management solutions using eco-friendly methods to ensure safe and healthy environments.',
    icon: <FaBug />,
    color: 'from-[#0A4B78] to-[#8B5CF6]',
  },
  {
    title: 'Deep Cleaning',
    description: 'Thorough deep cleaning services including COVID-19 disinfection, office reopening services, and specialized cleaning.',
    icon: <FiZap />,
    color: 'from-[#8B5CF6] to-[#06B981]',
  },
  {
    title: 'Staffing Solutions',
    description: 'Skilled, semi-skilled, and unskilled staffing solutions across all sectors, from patient care to industrial staffing.',
    icon: <FiUsers />,
    color: 'from-[#06B981] to-[#0A4B78]',
  },
]

export default function ServicesPage() {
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
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: 'linear',
            }}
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
          
          <motion.div
            className="absolute top-1/3 left-1/3 w-40 h-40 bg-[#06B981]/30 rounded-full blur-3xl"
            animate={{ x: [0, 100, 0], y: [0, -50, 0], scale: [1, 1.5, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute bottom-1/3 right-1/3 w-48 h-48 bg-[#8B5CF6]/30 rounded-full blur-3xl"
            animate={{ x: [0, -80, 0], y: [0, 60, 0], scale: [1, 1.3, 1] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          />
          
          <div className="absolute inset-0 opacity-10">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="hexagons" x="0" y="0" width="100" height="86.6" patternUnits="userSpaceOnUse">
                  <polygon points="50,0 93.3,25 93.3,75 50,100 6.7,75 6.7,25" fill="none" stroke="white" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#hexagons)" />
            </svg>
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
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
              Our Services
            </motion.span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto backdrop-blur-sm"
          >
            One company, many solutions. High-quality, value-for-money services.
          </motion.p>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '150px' }}
            transition={{ duration: 1, delay: 0.5 }}
            className="h-1 bg-gradient-to-r from-[#06B981] via-white to-[#8B5CF6] mx-auto mt-8 rounded-full shadow-lg shadow-[#06B981]/50"
          />
        </div>
      </SectionWrapper>

      <SectionWrapper className="bg-gradient-to-b from-white to-[#F7F9FA]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-[#0A4B78]">Comprehensive</span>{' '}
              <span className="bg-gradient-to-r from-[#8B5CF6] to-[#06B981] bg-clip-text text-transparent">Facility Management</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#0A4B78] via-[#8B5CF6] to-[#06B981] mx-auto rounded-full mb-6"></div>
            <p className="text-lg text-[#444444] max-w-3xl mx-auto">
              We promise to deliver high-quality services and value-for-money. We continuously develop, improve, and maintain services that are customer-focused, cost-effective, and best in class.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, rotateX: -15 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -12, rotateY: 5, transition: { duration: 0.3 } }}
                className="group perspective-1000"
              >
                <div className="relative h-full">
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${service.color} rounded-3xl blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-300`}
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  />
                  <Card className="h-full hover:shadow-2xl transition-all duration-300 border border-white/50 bg-white/90 backdrop-blur-xl relative overflow-hidden">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 text-white text-2xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg`}>
                      <motion.div
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                      >
                        {service.icon}
                      </motion.div>
                    </div>
                    <h3 className="text-2xl font-bold text-[#0A4B78] mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-[#0A4B78] group-hover:via-[#8B5CF6] group-hover:to-[#06B981] group-hover:bg-clip-text transition-all duration-300">
                      {service.title}
                    </h3>
                    <p className="text-[#444444] leading-relaxed">
                      {service.description}
                    </p>
                  </Card>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>
    </main>
  )
}
