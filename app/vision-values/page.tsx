'use client'

import SectionWrapper from '@/components/SectionWrapper'
import Card from '@/components/Card'
import { motion } from 'framer-motion'
import { FiTarget, FiUsers, FiAward, FiTrendingUp, FiShield, FiHeart } from 'react-icons/fi'

const values = [
  {
    title: 'Quality Excellence',
    description: 'We maintain the highest standards in every service we deliver, ensuring consistent quality across all operations.',
    icon: <FiAward />,
    color: 'from-[#0A4B78] to-[#8B5CF6]',
  },
  {
    title: 'Sustainability',
    description: 'Committed to reducing carbon footprint and promoting environment-friendly processes in all our operations.',
    icon: <FiHeart />,
    color: 'from-[#06B981] to-[#0A4B78]',
  },
  {
    title: 'Team Excellence',
    description: 'Our employees understand their role in transforming our organization and achieving our business goals.',
    icon: <FiUsers />,
    color: 'from-[#8B5CF6] to-[#06B981]',
  },
  {
    title: 'Innovation',
    description: 'Constantly evolving with technological innovations and state-of-the-art cloud-based management systems.',
    icon: <FiTrendingUp />,
    color: 'from-[#0A4B78] to-[#06B981]',
  },
  {
    title: 'Trust & Integrity',
    description: 'Our word is our bond. Honesty and integrity are the foundation of how we do business.',
    icon: <FiShield />,
    color: 'from-[#8B5CF6] to-[#0A4B78]',
  },
  {
    title: 'Growth Mindset',
    description: 'Evolving with the market and culture while remaining committed to our core fundamentals.',
    icon: <FiTarget />,
    color: 'from-[#06B981] to-[#8B5CF6]',
  },
]

export default function VisionValuesPage() {
  return (
    <main className="pt-20 overflow-hidden">
      {/* Futuristic Hero Section */}
      <SectionWrapper className="relative min-h-[80vh] flex items-center !px-0 overflow-hidden">
        <div className="absolute inset-0">
          {/* Animated gradient background */}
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
          
          {/* Animated geometric shapes */}
          <motion.div
            className="absolute top-20 right-20 w-72 h-72 border-2 border-white/20 rounded-full"
            animate={{
              rotate: 360,
              scale: [1, 1.2, 1],
            }}
            transition={{
              rotate: { duration: 20, repeat: Infinity, ease: 'linear' },
              scale: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
            }}
          />
          <motion.div
            className="absolute bottom-20 left-20 w-96 h-96 border-2 border-white/20 rounded-full"
            animate={{
              rotate: -360,
              scale: [1, 0.8, 1],
            }}
            transition={{
              rotate: { duration: 25, repeat: Infinity, ease: 'linear' },
              scale: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
            }}
          />
          
          {/* Floating orbs with glow */}
          <motion.div
            className="absolute top-1/4 left-1/4 w-32 h-32 bg-[#06B981]/30 rounded-full blur-3xl"
            animate={{
              x: [0, 100, 0],
              y: [0, -50, 0],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-[#8B5CF6]/30 rounded-full blur-3xl"
            animate={{
              x: [0, -80, 0],
              y: [0, 60, 0],
              scale: [1, 1.3, 1],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          
          {/* Hexagonal grid pattern */}
          <div className="absolute inset-0 opacity-10">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="hexagons" x="0" y="0" width="100" height="86.6" patternUnits="userSpaceOnUse">
                  <polygon
                    points="50,0 93.3,25 93.3,75 50,100 6.7,75 6.7,25"
                    fill="none"
                    stroke="white"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#hexagons)" />
            </svg>
          </div>
          
          {/* Animated lines */}
          <motion.div
            className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/50 to-transparent"
            animate={{
              x: ['-100%', '200%'],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-6"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-block px-6 py-2 bg-white/10 backdrop-blur-xl rounded-full text-white/90 text-sm font-semibold mb-6 border border-white/30 shadow-lg"
              whileHover={{ scale: 1.05 }}
            >
              Our Foundation
            </motion.span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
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
              Vision &
            </motion.span>
            <motion.span
              className="block bg-gradient-to-r from-white via-[#06B981] to-white bg-clip-text text-transparent"
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
              style={{ backgroundSize: '200% 200%' }}
            >
              Values
            </motion.span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed backdrop-blur-sm"
          >
            Our commitment to quality, sustainability, and excellence
          </motion.p>

          {/* Animated decorative line with glow */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '150px' }}
            transition={{ duration: 1, delay: 0.5 }}
            className="h-1 bg-gradient-to-r from-[#06B981] via-white to-[#8B5CF6] mx-auto mt-8 rounded-full shadow-lg shadow-[#06B981]/50"
          />
        </div>
      </SectionWrapper>

      {/* Vision Section with Glassmorphism */}
      <SectionWrapper className="bg-gradient-to-b from-white to-[#F7F9FA]">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-[#0A4B78]">Our</span>{' '}
              <span className="bg-gradient-to-r from-[#8B5CF6] to-[#06B981] bg-clip-text text-transparent">Vision</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#0A4B78] via-[#8B5CF6] to-[#06B981] mx-auto rounded-full"></div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 items-center mb-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#0A4B78]/20 to-[#8B5CF6]/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all"></div>
              <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl p-8 border border-white/50 shadow-2xl">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#8B5CF6]/10 rounded-full blur-2xl -mr-16 -mt-16"></div>
                <p className="text-lg text-[#444444] leading-relaxed relative z-10">
                  In the past 15 years of operations, <span className="font-semibold text-[#0A4B78]">PHGS Services</span> has evolved from a Facility Management provider to become a consortium of services related to industrial operations—from operations services, material procurement, manpower deployment, and consulting.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#0A4B78] to-[#06B981] rounded-3xl shadow-2xl group-hover:shadow-[#06B981]/50 transition-all"></div>
              <div className="relative bg-gradient-to-br from-[#0A4B78] to-[#06B981] rounded-3xl p-8 text-white">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-16 -mt-16"></div>
                <motion.div
                  animate={{
                    boxShadow: [
                      '0 0 20px rgba(6,185,129,0.3)',
                      '0 0 40px rgba(6,185,129,0.5)',
                      '0 0 20px rgba(6,185,129,0.3)',
                    ],
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute inset-0 rounded-3xl"
                />
                <p className="text-lg leading-relaxed relative z-10">
                  This is not our end goal or final milestone, but a clear commitment to evolve with the market and culture while remaining committed to our core fundamentals of <span className="font-bold">quality, sustainability, and excellence</span>. PHGS Services employees understand the role they play as individuals and within teams in transforming our organization and achieving our business goals.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </SectionWrapper>

      {/* Values Grid with Futuristic Cards */}
      <SectionWrapper className="bg-gradient-to-b from-[#F7F9FA] to-white relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-full h-full" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, #0A4B78 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-[#0A4B78]">Core</span>{' '}
              <span className="bg-gradient-to-r from-[#8B5CF6] to-[#06B981] bg-clip-text text-transparent">Values</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#0A4B78] via-[#8B5CF6] to-[#06B981] mx-auto rounded-full"></div>
            <p className="text-lg text-[#444444] mt-6 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, rotateX: -15 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ 
                  y: -12,
                  rotateY: 5,
                  transition: { duration: 0.3 }
                }}
                className="group perspective-1000"
              >
                <div className="relative h-full">
                  {/* Glow effect */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${value.color} rounded-3xl blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-300`}
                    animate={{
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                  
                  {/* Glass card */}
                  <Card className="h-full hover:shadow-2xl transition-all duration-300 border border-white/50 bg-white/90 backdrop-blur-xl relative overflow-hidden">
                    {/* Animated border gradient */}
                    <motion.div
                      className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{
                        background: `linear-gradient(135deg, ${value.color.includes('#0A4B78') ? '#0A4B78' : value.color.includes('#06B981') ? '#06B981' : '#8B5CF6'}, ${value.color.includes('#8B5CF6') ? '#8B5CF6' : '#06B981'})`,
                        padding: '2px',
                        WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                        WebkitMaskComposite: 'xor',
                        maskComposite: 'exclude',
                      }}
                    />
                    
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${value.color} flex items-center justify-center mb-6 text-white text-2xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg`}>
                      <motion.div
                        animate={{
                          rotate: [0, 10, -10, 0],
                        }}
                        transition={{
                          duration: 4,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                      >
                        {value.icon}
                      </motion.div>
                    </div>
                    <h3 className="text-2xl font-bold text-[#0A4B78] mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-[#0A4B78] group-hover:via-[#8B5CF6] group-hover:to-[#06B981] group-hover:bg-clip-text transition-all duration-300">
                      {value.title}
                    </h3>
                    <p className="text-[#444444] leading-relaxed">
                      {value.description}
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
