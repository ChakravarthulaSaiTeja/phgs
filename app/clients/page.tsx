'use client'

import SectionWrapper from '@/components/SectionWrapper'
import Card from '@/components/Card'
import { motion } from 'framer-motion'

const clientCategories = [
  'Central Government Bodies',
  'State Government Bodies',
  'IT/SEZ Companies',
  'Hospitals & Healthcare',
  'Educational Institutions',
  'Banking & Financial',
  'Manufacturing Industries',
  'Retail & Shopping Malls',
  'Logistics & Warehouses',
  'Gated Communities',
]

export default function ClientsPage() {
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
          
          <div className="absolute inset-0 opacity-10">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="hexagons-clients" x="0" y="0" width="100" height="86.6" patternUnits="userSpaceOnUse">
                  <polygon points="50,0 93.3,25 93.3,75 50,100 6.7,75 6.7,25" fill="none" stroke="white" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#hexagons-clients)" />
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
              Our Clients
            </motion.span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto backdrop-blur-sm"
          >
            Trusted by leading organizations across India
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
              <span className="text-[#0A4B78]">Trusted</span>{' '}
              <span className="bg-gradient-to-r from-[#8B5CF6] to-[#06B981] bg-clip-text text-transparent">Partners</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#0A4B78] via-[#8B5CF6] to-[#06B981] mx-auto rounded-full mb-6"></div>
            <p className="text-lg text-[#444444] max-w-3xl mx-auto">
              We serve a diverse range of clients across multiple sectors, delivering excellence in every project.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {clientCategories.map((category, index) => (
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
                    className="absolute inset-0 bg-gradient-to-br from-[#0A4B78] via-[#8B5CF6] to-[#06B981] rounded-3xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-300"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  />
                  <Card className="h-full hover:shadow-2xl transition-all duration-300 border border-white/50 bg-white/90 backdrop-blur-xl relative overflow-hidden text-center">
                    <h3 className="font-semibold text-[#0A4B78] text-lg group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-[#0A4B78] group-hover:via-[#8B5CF6] group-hover:to-[#06B981] group-hover:bg-clip-text transition-all duration-300">
                      {category}
                    </h3>
                  </Card>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper className="bg-gradient-to-b from-[#F7F9FA] to-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, #0A4B78 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}></div>
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-[#0A4B78] mb-4"
          >
            Join Our Growing Client Family
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-[#444444] mb-8"
          >
            Experience the PHGS difference. Partner with us for reliable, professional facility management solutions.
          </motion.p>
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            href="/contact"
            className="inline-block bg-gradient-to-r from-[#0A4B78] to-[#06B981] text-white px-8 py-4 rounded-lg font-semibold hover:shadow-xl hover:scale-105 transition-all transform"
          >
            Get Started Today
          </motion.a>
        </div>
      </SectionWrapper>
    </main>
  )
}
