'use client'

import SectionWrapper from '@/components/SectionWrapper'
import Card from '@/components/Card'
import { motion } from 'framer-motion'
import { FiUsers, FiBriefcase, FiDollarSign, FiCode, FiTool, FiClock } from 'react-icons/fi'

const staffingServices = [
  {
    title: 'IT Staffing',
    description: 'Technical professionals for IT and ITeS companies, including developers, support staff, and technical specialists.',
    icon: <FiCode />,
    color: 'from-[#0A4B78] to-[#8B5CF6]',
  },
  {
    title: 'Accounting & Financial Staffing',
    description: 'Qualified accounting, financial, and managerial professionals for finance departments and organizations.',
    icon: <FiDollarSign />,
    color: 'from-[#8B5CF6] to-[#06B981]',
  },
  {
    title: 'Recruitment Process Outsourcing',
    description: 'End-to-end recruitment solutions handling the entire hiring process from sourcing to onboarding.',
    icon: <FiBriefcase />,
    color: 'from-[#06B981] to-[#0A4B78]',
  },
  {
    title: 'Technical & Industrial Staffing',
    description: 'Skilled, semi-skilled, and unskilled workers for manufacturing, industrial, and technical operations.',
    icon: <FiTool />,
    color: 'from-[#0A4B78] to-[#06B981]',
  },
  {
    title: 'Offshore Requirements',
    description: 'Staffing solutions for offshore projects and international requirements with qualified professionals.',
    icon: <FiUsers />,
    color: 'from-[#8B5CF6] to-[#0A4B78]',
  },
  {
    title: 'Temporary Staffing',
    description: 'Flexible temporary staffing solutions for short-term projects, seasonal needs, and special events.',
    icon: <FiClock />,
    color: 'from-[#06B981] to-[#8B5CF6]',
  },
]

export default function StaffingSolutionsPage() {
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
                <pattern id="hexagons-staffing" x="0" y="0" width="100" height="86.6" patternUnits="userSpaceOnUse">
                  <polygon points="50,0 93.3,25 93.3,75 50,100 6.7,75 6.7,25" fill="none" stroke="white" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#hexagons-staffing)" />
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
              Staffing
            </motion.span>
            <motion.span
              className="block bg-gradient-to-r from-white via-[#8B5CF6] to-white bg-clip-text text-transparent"
              animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
              style={{ backgroundSize: '200% 200%' }}
            >
              Solutions
            </motion.span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto backdrop-blur-sm"
          >
            Finding the right people to meet your specific needs
          </motion.p>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '150px' }}
            transition={{ duration: 1, delay: 0.5 }}
            className="h-1 bg-gradient-to-r from-[#06B981] via-white to-[#8B5CF6] mx-auto mt-8 rounded-full shadow-lg shadow-[#06B981]/50"
          />
        </div>
      </SectionWrapper>

      <SectionWrapper className="bg-white">
        <div className="max-w-4xl mx-auto mb-12">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-lg text-[#444444] leading-relaxed text-center"
          >
            We have a workforce spread all over India with one mission—finding the right people to meet your specific needs. Whether you need people with certain experience levels in particular domains or in specific locations, our competent staffing services division will find professionals who meet your unique requirements.
          </motion.p>
        </div>
        
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-[#0A4B78]">Our Staffing</span>{' '}
              <span className="bg-gradient-to-r from-[#8B5CF6] to-[#06B981] bg-clip-text text-transparent">Services</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#0A4B78] via-[#8B5CF6] to-[#06B981] mx-auto rounded-full mb-6"></div>
            <p className="text-lg text-[#444444] max-w-2xl mx-auto">
              Comprehensive staffing solutions across all skill levels and industries
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {staffingServices.map((service, index) => (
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
            24/7 Support Available
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-[#444444] mb-6"
          >
            Have questions? We're here to help around the clock.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a
              href="mailto:info@phgsservices.com"
              className="text-[#0A4B78] hover:text-[#06B981] font-medium transition-colors"
            >
              info@phgsservices.com
            </a>
            <span className="hidden sm:inline text-[#444444]">|</span>
            <a
              href="https://wa.me/919941711116"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0A4B78] hover:text-[#06B981] font-medium transition-colors"
            >
              WhatsApp: +91 99417 11116
            </a>
          </motion.div>
        </div>
      </SectionWrapper>
    </main>
  )
}
