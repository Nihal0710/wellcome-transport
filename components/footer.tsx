'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Facebook, Linkedin, Twitter, Mail, Phone } from 'lucide-react'

const quickLinks = [
  { label: 'Home', href: '#' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Locations', href: '#locations-section' },
  { label: 'Contact', href: '#contact' },
]

const services = [
  { label: 'Full Truck Load', href: '#' },
  { label: 'Part Load Services', href: '#' },
  { label: 'Warehousing', href: '#' },
  { label: 'Express Delivery', href: '#' },
]

const social = [
  { icon: Facebook, label: 'Facebook', href: '#' },
  { icon: Linkedin, label: 'LinkedIn', href: '#' },
  { icon: Twitter, label: 'Twitter', href: '#' },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-black border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16 md:py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 group">
              <Image
                src="/wtc-logo.png"
                alt="Wellcome Transport Company Logo"
                width={50}
                height={50}
                className="h-12 w-auto"
              />
            </Link>
            <p className="text-gray-400 text-sm font-inter leading-relaxed">
              India's trusted logistics partner since 2000. Fast, reliable, and transparent transport solutions.
            </p>
            <div className="flex items-center gap-3 pt-4">
              <span className="text-xs text-gray-500 font-montserrat">Follow us:</span>
              <div className="flex gap-3">
                {social.map((item, idx) => {
                  const Icon = item.icon
                  return (
                    <a
                      key={idx}
                      href={item.href}
                      className="w-10 h-10 flex items-center justify-center bg-secondary rounded-lg hover:bg-accent hover:text-background transition-all"
                      title={item.label}
                    >
                      <Icon size={18} />
                    </a>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-montserrat font-bold text-white mb-6 text-lg">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-accent transition-colors text-sm font-inter"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-montserrat font-bold text-white mb-6 text-lg">Services</h3>
            <ul className="space-y-3">
              {services.map((service, idx) => (
                <li key={idx}>
                  <a
                    href={service.href}
                    className="text-gray-400 hover:text-accent transition-colors text-sm font-inter"
                  >
                    {service.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-montserrat font-bold text-white mb-6 text-lg">Contact Us</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Phone size={16} className="text-accent flex-shrink-0 mt-1" />
                <a href="tel:+91-7509778001" className="text-gray-400 hover:text-accent transition-colors text-sm font-inter">
                  +91-7509778001
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Mail size={16} className="text-accent flex-shrink-0 mt-1" />
                <a href="mailto:wellcometransportindore@gmail.com" className="text-gray-400 hover:text-accent transition-colors text-sm font-inter">
                  wellcometransportindore@gmail.com
                </a>
              </div>
              <div className="pt-2">
                <p className="text-xs text-gray-500 font-montserrat mb-2">GST No.</p>
                <p className="text-accent font-montserrat font-semibold text-sm">23 ALZPR 5388 J1Z2</p>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border"></div>

        {/* Bottom Footer */}
        <div className="py-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm font-inter text-center sm:text-left">
            © {currentYear} Wellcome Transport Company. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-gray-500 hover:text-accent transition-colors font-inter">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-500 hover:text-accent transition-colors font-inter">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
