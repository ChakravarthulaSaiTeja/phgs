'use client'

import Link from 'next/link'
import Image from 'next/image'
import { FiFacebook, FiTwitter, FiLinkedin, FiPhone, FiMail } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'

const quickLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/vision-values', label: 'Vision & Values' },
  { href: '/services', label: 'Services' },
  { href: '/staffing-solutions', label: 'Staffing Solutions' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/clients', label: 'Our Clients' },
  { href: '/careers', label: 'Careers' },
  { href: '/contact', label: 'Contact Us' },
]

const industries = [
  'Central Government',
  'State Government',
  'Industries',
  'IT/SEZ',
  'Hospitals',
  'Colleges & Schools',
  'Banks',
  'Shipping Yards',
  'Logistics/Warehouse',
  'Gated Communities',
  'Shopping Malls',
]

const services = [
  'Integrated Facility Management',
  'Soft FM Solutions',
  'Hard FM Solutions',
  'Security Guards',
  'Landscaping',
  'Pest Control',
  'Deep Cleaning',
]

export default function Footer() {
  return (
    <footer className="bg-[#0A4B78] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Link href="/" className="flex items-center space-x-3 mb-4">
              <div className="relative w-16 h-16 flex-shrink-0">
                <Image
                  src="/images/logo.png"
                  alt="PHGS Services Logo"
                  fill
                  className="object-contain"
                  onError={(e) => {
                    // Fallback: hide image if not found
                    e.currentTarget.style.display = 'none'
                  }}
                />
              </div>
              <h3 className="text-2xl font-bold">PHGS Services</h3>
            </Link>
            <p className="text-white/80 text-sm mb-4">
              A solution-oriented facility & workforce management partner with 15+ years of excellence across India.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-[#06B981] transition-colors">
                <FiFacebook size={20} />
              </a>
              <a href="#" className="hover:text-[#06B981] transition-colors">
                <FiTwitter size={20} />
              </a>
              <a href="#" className="hover:text-[#06B981] transition-colors">
                <FiLinkedin size={20} />
              </a>
              <a href="https://wa.me/919941711116" className="hover:text-[#06B981] transition-colors">
                <FaWhatsapp size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/80 hover:text-[#06B981] transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Industries</h4>
            <ul className="space-y-2">
              {industries.slice(0, 6).map((industry) => (
                <li key={industry}>
                  <span className="text-white/80 text-sm">{industry}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2 text-sm">
                <FiPhone className="text-[#06B981]" />
                <a href="tel:+919941711116" className="text-white/80 hover:text-[#06B981]">
                  +91 99417 11116
                </a>
              </li>
              <li className="flex items-center space-x-2 text-sm">
                <FiMail className="text-[#06B981]" />
                    <a href="mailto:info@phgsservices.com" className="text-white/80 hover:text-[#06B981]">
                  info@phgsservices.com
                </a>
              </li>
              <li className="pt-4">
                <Link
                  href="/contact"
                  className="inline-block bg-[#06B981] hover:bg-[#06B981]/90 text-white px-6 py-2 rounded-lg font-medium transition-colors text-sm"
                >
                  Get a Quote
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 mt-12 pt-8 text-center text-sm text-white/60">
          <p>&copy; {new Date().getFullYear()} PHGS Services. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  )
}
