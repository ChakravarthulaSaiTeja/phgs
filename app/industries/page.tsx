'use client'

import SectionWrapper from '@/components/SectionWrapper'
import Card from '@/components/Card'
import { motion } from 'framer-motion'
import { FiHome, FiBriefcase, FiHeart, FiBook, FiDollarSign, FiTruck, FiShoppingBag, FiLock } from 'react-icons/fi'

const industries = [
  {
    title: 'Central & State Government',
    description: 'Comprehensive facility management solutions for government bodies, ensuring compliance, security, and operational excellence.',
    icon: <FiHome />,
    color: 'from-[#0A4B78] to-[#8B5CF6]',
  },
  {
    title: 'Manufacturing Industries',
    description: 'Customized facility management and staffing solutions for manufacturing industries of any size and sector.',
    icon: <FiBriefcase />,
    color: 'from-[#8B5CF6] to-[#06B981]',
  },
  {
    title: 'IT & SEZ',
    description: 'Full range of facility management solutions tailored for IT and ITeS clientele with specialized service requirements.',
    icon: <FiLock />,
    color: 'from-[#06B981] to-[#0A4B78]',
  },
  {
    title: 'Healthcare & Hospitals',
    description: 'Specialized division with deep understanding of patient care facility requirements, including COVID-19 protocols.',
    icon: <FiHeart />,
    color: 'from-[#0A4B78] to-[#06B981]',
  },
  {
    title: 'Educational Institutions',
    description: 'Services focused on safety, security, and comfort for colleges, schools, and educational campuses.',
    icon: <FiBook />,
    color: 'from-[#8B5CF6] to-[#0A4B78]',
  },
  {
    title: 'Banking & Financial',
    description: 'Facility management emphasizing safety, security, and confidentiality for banking and financial institutions.',
    icon: <FiDollarSign />,
    color: 'from-[#06B981] to-[#8B5CF6]',
  },
  {
    title: 'Retail & Shopping Malls',
    description: 'Customized solutions for retail clients, shopping malls, and retail stores with high footfall management.',
    icon: <FiShoppingBag />,
    color: 'from-[#0A4B78] to-[#8B5CF6]',
  },
  {
    title: 'Logistics & Warehouses',
    description: 'Specialized facility management for shipping yards, logistics centers, and warehouse operations.',
    icon: <FiTruck />,
    color: 'from-[#8B5CF6] to-[#06B981]',
  },
  {
    title: 'Gated Communities',
    description: 'Bespoke services for residential townships and gated communities, ensuring safety and comfort for residents.',
    icon: <FiHome />,
    color: 'from-[#06B981] to-[#0A4B78]',
  },
]

export default function IndustriesPage() {
  return (
    <main className="pt-20 overflow-hidden">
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
                <pattern id="hexagons-industries" x="0" y="0" width="100" height="86.6" patternUnits="userSpaceOnUse">
                  <polygon points="50,0 93.3,25 93.3,75 50,100 6.7,75 6.7,25" fill="none" stroke="white" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#hexagons-industries)" />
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
                  '0 0 40px rgba(139,92,246,0.5)',
                  '0 0 20px rgba(255,255,255,0.5)',
                ],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Industries We
            </motion.span>
            <motion.span
              className="block bg-gradient-to-r from-white via-[#06B981] to-white bg-clip-text text-transparent"
              animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
              style={{ backgroundSize: '200% 200%' }}
            >
              Serve
            </motion.span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto backdrop-blur-sm"
          >
            Tailored solutions across diverse sectors
          </motion.p>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '150px' }}
            transition={{ duration: 1, delay: 0.5 }}
            className="h-1 bg-gradient-to-r from-[#06B981] via-white to-[#8B5CF6] mx-auto mt-8 rounded-full shadow-lg shadow-[#8B5CF6]/50"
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
              <span className="text-[#0A4B78]">Our Expertise</span>{' '}
              <span className="bg-gradient-to-r from-[#8B5CF6] to-[#06B981] bg-clip-text text-transparent">Across Sectors</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#0A4B78] via-[#8B5CF6] to-[#06B981] mx-auto rounded-full mb-6"></div>
            <p className="text-lg text-[#444444] max-w-3xl mx-auto">
              We provide specialized facility management and staffing solutions customized to meet the unique requirements of each industry.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((industry, index) => (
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
                    className={`absolute inset-0 bg-gradient-to-br ${industry.color} rounded-3xl blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-300`}
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  />
                  <Card className="h-full hover:shadow-2xl transition-all duration-300 border border-white/50 bg-white/90 backdrop-blur-xl relative overflow-hidden">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${industry.color} flex items-center justify-center mb-6 text-white text-2xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg`}>
                      <motion.div
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                      >
                        {industry.icon}
                      </motion.div>
                    </div>
                    <h3 className="text-2xl font-bold text-[#0A4B78] mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-[#0A4B78] group-hover:via-[#8B5CF6] group-hover:to-[#06B981] group-hover:bg-clip-text transition-all duration-300">
                      {industry.title}
                    </h3>
                    <p className="text-[#444444] leading-relaxed">
                      {industry.description}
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
