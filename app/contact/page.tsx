'use client'

import { useState, type FormEvent, type ChangeEvent } from 'react'
import SectionWrapper from '@/components/SectionWrapper'
import { motion } from 'framer-motion'
import { FiPhone, FiMail, FiMapPin, FiHome, FiShield, FiDroplet, FiSettings, FiUsers, FiZap } from 'react-icons/fi'
import { FaLeaf, FaBug, FaWhatsapp as FaWhatsappIcon } from 'react-icons/fa'

const services = [
  { name: 'Integrated Facility Management', icon: <FiHome />, color: 'from-[#0A4B78] to-[#8B5CF6]' },
  { name: 'Soft FM Solutions', icon: <FiSettings />, color: 'from-[#8B5CF6] to-[#06B981]' },
  { name: 'Hard FM Solutions', icon: <FiSettings />, color: 'from-[#06B981] to-[#0A4B78]' },
  { name: 'Security Services', icon: <FiShield />, color: 'from-[#0A4B78] to-[#06B981]' },
  { name: 'Housekeeping Services', icon: <FiDroplet />, color: 'from-[#8B5CF6] to-[#0A4B78]' },
  { name: 'Landscaping & Horticulture', icon: <FaLeaf />, color: 'from-[#06B981] to-[#8B5CF6]' },
  { name: 'Pest Control', icon: <FaBug />, color: 'from-[#0A4B78] to-[#8B5CF6]' },
  { name: 'Deep Cleaning', icon: <FiZap />, color: 'from-[#8B5CF6] to-[#06B981]' },
  { name: 'Staffing Solutions', icon: <FiUsers />, color: 'from-[#06B981] to-[#0A4B78]' },
  { name: 'IT Staffing', icon: <FiUsers />, color: 'from-[#0A4B78] to-[#8B5CF6]' },
  { name: 'Accounting & Financial Staffing', icon: <FiUsers />, color: 'from-[#8B5CF6] to-[#06B981]' },
  { name: 'Recruitment Process Outsourcing', icon: <FiUsers />, color: 'from-[#06B981] to-[#0A4B78]' },
  { name: 'Technical & Industrial Staffing', icon: <FiUsers />, color: 'from-[#0A4B78] to-[#06B981]' },
  { name: 'Offshore Requirements', icon: <FiUsers />, color: 'from-[#8B5CF6] to-[#0A4B78]' },
  { name: 'Temporary Staffing', icon: <FiUsers />, color: 'from-[#06B981] to-[#8B5CF6]' },
  { name: 'Other', icon: <FiSettings />, color: 'from-[#0A4B78] to-[#06B981]' },
]

const offices = [
  {
    city: 'Visakhapatnam',
    address: 'Corporate Office',
    phone: '+91 99417 11116',
    email: 'info@phgsservices.com',
  },
  {
    city: 'Hyderabad',
    address: 'Regional Office',
    phone: '+91 99417 11116',
    email: 'info@phgsservices.com',
  },
  {
    city: 'Bangalore',
    address: 'Regional Office',
    phone: '+91 99417 11116',
    email: 'info@phgsservices.com',
  },
  {
    city: 'Mumbai',
    address: 'Regional Office',
    phone: '+91 99417 11116',
    email: 'info@phgsservices.com',
  },
]

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    service: '',
    message: '',
  })

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!formData.service) {
      alert('Please select a service')
      return
    }
    // Handle form submission
    console.log('Form submitted:', formData)
    alert('Thank you for your message! We will get back to you soon.')
    setFormData({ name: '', company: '', phone: '', email: '', service: '', message: '' })
  }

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
                <pattern id="hexagons-contact" x="0" y="0" width="100" height="86.6" patternUnits="userSpaceOnUse">
                  <polygon points="50,0 93.3,25 93.3,75 50,100 6.7,75 6.7,25" fill="none" stroke="white" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#hexagons-contact)" />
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
              Contact Us
            </motion.span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto backdrop-blur-sm"
          >
            Get in touch with our team for facility management solutions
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
              <span className="text-[#0A4B78]">Get In</span>{' '}
              <span className="bg-gradient-to-r from-[#8B5CF6] to-[#06B981] bg-clip-text text-transparent">Touch</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#0A4B78] via-[#8B5CF6] to-[#06B981] mx-auto rounded-full mb-6"></div>
            <p className="text-lg text-[#444444] max-w-2xl mx-auto">
              We're here to help. Reach out to us through any of these channels.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#0A4B78]/10 via-[#8B5CF6]/10 to-[#06B981]/10 rounded-3xl blur-xl"></div>
              <div className="relative bg-white/90 backdrop-blur-xl rounded-3xl p-8 border border-white/50 shadow-2xl">
                <h3 className="text-2xl font-bold text-[#0A4B78] mb-6">Send us a Message</h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-[#0A0A0A] mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0A4B78] focus:border-transparent transition-all bg-white/50 backdrop-blur-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-[#0A0A0A] mb-2">
                      Company
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0A4B78] focus:border-transparent transition-all bg-white/50 backdrop-blur-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-[#0A0A0A] mb-2">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0A4B78] focus:border-transparent transition-all bg-white/50 backdrop-blur-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-[#0A0A0A] mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0A4B78] focus:border-transparent transition-all bg-white/50 backdrop-blur-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#0A0A0A] mb-4">
                      Service Interested In *
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-64 overflow-y-auto p-2 border border-gray-200 rounded-lg bg-white/30 backdrop-blur-sm">
                      {services.map((service) => (
                        <motion.button
                          key={service.name}
                          type="button"
                          onClick={() => setFormData({ ...formData, service: service.name })}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className={`relative p-3 rounded-xl border-2 transition-all text-left group ${
                            formData.service === service.name
                              ? 'border-[#0A4B78] bg-gradient-to-br ' + service.color + ' text-white shadow-lg'
                              : 'border-gray-200 bg-white/50 hover:border-[#0A4B78]/50 hover:bg-white/80'
                          }`}
                        >
                          <div className={`flex items-center space-x-2 ${
                            formData.service === service.name ? 'text-white' : 'text-[#0A4B78]'
                          }`}>
                            <div className={`flex-shrink-0 ${
                              formData.service === service.name
                                ? 'text-white'
                                : 'text-[#0A4B78] group-hover:text-[#06B981]'
                            }`}>
                              {service.icon}
                            </div>
                            <span className="text-xs font-medium leading-tight">{service.name}</span>
                          </div>
                          {formData.service === service.name && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="absolute top-1 right-1 w-4 h-4 bg-white rounded-full flex items-center justify-center"
                            >
                              <svg className="w-3 h-3 text-[#06B981]" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            </motion.div>
                          )}
                        </motion.button>
                      ))}
                    </div>
                    {!formData.service && (
                      <p className="text-xs text-red-500 mt-2">Please select a service</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-[#0A0A0A] mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0A4B78] focus:border-transparent transition-all bg-white/50 backdrop-blur-sm resize-none"
                    />
                  </div>
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full bg-gradient-to-r from-[#0A4B78] to-[#06B981] text-white px-8 py-4 rounded-lg font-semibold hover:shadow-xl transition-all shadow-lg"
                  >
                    Send Message
                  </motion.button>
                </form>
              </div>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6"
            >
              <div className="relative">
                {/* Subtle glow effect */}
                <motion.div
                  className="absolute inset-0 bg-[#0A4B78] rounded-3xl blur-xl opacity-30"
                  animate={{
                    opacity: [0.2, 0.4, 0.2],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
                
                {/* Decorative elements */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#06B981]/10 rounded-full blur-2xl -mr-16 -mt-16"></div>
                <div className="absolute bottom-0 left-0 w-40 h-40 bg-[#8B5CF6]/10 rounded-full blur-2xl -ml-20 -mb-20"></div>
                
                {/* Subtle pattern overlay */}
                <div className="absolute inset-0 opacity-3 rounded-3xl overflow-hidden">
                  <div className="absolute inset-0" style={{
                    backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.1) 1px, transparent 0)`,
                    backgroundSize: '30px 30px',
                  }}></div>
                </div>
                
                <div className="relative bg-[#0A4B78] rounded-3xl p-8 text-white shadow-2xl border border-white/10">
                  <motion.h3
                    initial={{ opacity: 0, y: -10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-2xl font-bold mb-8 text-white"
                  >
                    Contact Information
                  </motion.h3>
                  <div className="space-y-6">
                    {[
                      { icon: <FiPhone />, label: 'Phone', value: '+91 99417 11116', href: 'tel:+919941711116' },
                      { icon: <FiMail />, label: 'Email', value: 'info@phgsservices.com', href: 'mailto:info@phgsservices.com' },
                      { icon: <FaWhatsappIcon />, label: 'WhatsApp', value: '+91 99417 11116', href: 'https://wa.me/919941711116', external: true },
                    ].map((contact, index) => (
                      <motion.div
                        key={contact.label}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                        whileHover={{ x: 5, transition: { duration: 0.2 } }}
                        className="flex items-start space-x-4 group cursor-pointer"
                      >
                        <motion.div
                          className="flex-shrink-0 w-14 h-14 bg-[#0A4B78] rounded-xl flex items-center justify-center shadow-lg relative overflow-hidden"
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          transition={{ duration: 0.2 }}
                        >
                          {/* Animated background in icon */}
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-br from-[#06B981] to-[#8B5CF6] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            animate={{
                              backgroundPosition: ['0% 0%', '100% 100%'],
                            }}
                            transition={{
                              duration: 3,
                              repeat: Infinity,
                              repeatType: 'reverse',
                              ease: 'linear',
                            }}
                            style={{
                              backgroundSize: '200% 200%',
                            }}
                          />
                          <div className="relative z-10 text-white text-xl">
                            {contact.icon}
                          </div>
                          {/* Glow effect on hover */}
                          <motion.div
                            className="absolute inset-0 bg-white/20 rounded-xl blur-md opacity-0 group-hover:opacity-100 transition-opacity"
                            animate={{
                              scale: [1, 1.2, 1],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              ease: 'easeInOut',
                            }}
                          />
                        </motion.div>
                        <div className="flex-1">
                          <h4 className="font-bold text-white mb-1 text-lg group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-white group-hover:via-[#06B981] group-hover:to-white group-hover:bg-clip-text transition-all duration-300">
                            {contact.label}
                          </h4>
                          <a
                            href={contact.href}
                            target={contact.external ? '_blank' : undefined}
                            rel={contact.external ? 'noopener noreferrer' : undefined}
                            className="text-white/95 hover:text-white transition-colors text-base flex items-center space-x-2 group/link"
                          >
                            <span>{contact.value}</span>
                            {contact.external && (
                              <motion.svg
                                className="w-4 h-4 opacity-0 group-hover/link:opacity-100 transition-opacity"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                animate={{ x: [0, 3, 0] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                              >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                              </motion.svg>
                            )}
                          </a>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quick Action Buttons */}
              <div className="grid grid-cols-2 gap-4">
                <motion.a
                  href="tel:+919941711116"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white rounded-2xl p-6 text-center hover:shadow-xl transition-all group border border-gray-100"
                >
                  <FiPhone className="text-[#0A4B78] text-3xl mx-auto mb-3 group-hover:scale-110 transition-transform" />
                  <h4 className="font-semibold text-[#0A4B78]">Call Us</h4>
                </motion.a>
                <motion.a
                  href="https://wa.me/919941711116"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-[#06B981] rounded-2xl p-6 text-center text-white hover:shadow-xl transition-all group shadow-lg"
                >
                  <FaWhatsappIcon className="text-white text-3xl mx-auto mb-3 group-hover:scale-110 transition-transform" />
                  <h4 className="font-semibold">WhatsApp</h4>
                </motion.a>
              </div>
            </motion.div>
          </div>

          {/* Office Locations */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-16"
          >
            <h3 className="text-3xl font-bold text-[#0A4B78] mb-8 text-center">Our Office Locations</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {offices.map((office, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -8, transition: { duration: 0.3 } }}
                  className="group relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[#0A4B78]/10 via-[#8B5CF6]/10 to-[#06B981]/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="relative bg-white/90 backdrop-blur-xl rounded-2xl p-6 border border-white/50 shadow-lg hover:shadow-xl transition-all">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#0A4B78] to-[#06B981] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <FiMapPin className="text-white text-xl" />
                    </div>
                    <h4 className="text-xl font-bold text-[#0A4B78] mb-2">{office.city}</h4>
                    <p className="text-[#444444] text-sm mb-4">{office.address}</p>
                    <div className="space-y-2 text-sm">
                      <a href={`tel:${office.phone}`} className="block text-[#0A4B78] hover:text-[#06B981] transition-colors">
                        {office.phone}
                      </a>
                      <a href={`mailto:${office.email}`} className="block text-[#0A4B78] hover:text-[#06B981] transition-colors">
                        {office.email}
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </SectionWrapper>
    </main>
  )
}
