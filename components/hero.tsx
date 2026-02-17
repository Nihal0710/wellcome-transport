'use client'

import { useEffect, useState } from 'react'
import { Phone, MessageCircle } from 'lucide-react'

interface FloatingStat {
  label: string
  value: string
}

const stats: FloatingStat[] = [
  { label: 'Trucks', value: '50+' },
  { label: 'Cities', value: '20+' },
  { label: 'Clients', value: '500+' },
]

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/hero-trucks.jpg)',
          backgroundPosition: 'center',
        }}
      >
        {/* Dark Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent opacity-85"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="inline-block mb-6">
              <span className="inline-block px-4 py-2 bg-accent/10 border border-accent text-accent rounded-full text-sm font-montserrat font-semibold">
                Since 2000
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-montserrat font-bold text-white mb-6 leading-tight text-balance">
              India's Trusted Logistics Partner
            </h1>

            <p className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed max-w-lg text-balance">
              Fast, Reliable & Transparent Transport Solutions
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-4 bg-accent text-background rounded-lg hover:bg-white hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] transition-all font-montserrat font-semibold text-lg"
              >
                Get Quote
              </a>
              <a
                href="tel:+91-XXXXXXXXXX"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-accent text-accent rounded-lg hover:bg-accent hover:text-background transition-all font-montserrat font-semibold text-lg"
              >
                <Phone size={20} />
                Call Now
              </a>
            </div>

            {/* Stats Row - Mobile */}
            <div className="lg:hidden grid grid-cols-3 gap-4">
              {stats.map((stat, idx) => (
                <div key={idx} className="text-center">
                  <div className="text-2xl md:text-3xl font-montserrat font-bold text-accent mb-1">{stat.value}</div>
                  <div className="text-xs md:text-sm text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Floating Stats Cards */}
          <div className="hidden lg:grid grid-cols-1 gap-6 h-full items-center justify-end">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className={`premium-card p-8 rounded-2xl text-center transform transition-all duration-700 hover-lift ${
                  isVisible
                    ? 'opacity-100 translate-x-0'
                    : 'opacity-0 translate-x-20'
                }`}
                style={{
                  transitionDelay: `${(idx + 1) * 200}ms`,
                }}
              >
                <div className="text-5xl font-montserrat font-bold text-accent mb-3">
                  {stat.value}
                </div>
                <div className="text-gray-300 font-inter text-lg">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="flex flex-col items-center gap-2 animate-bounce">
          <span className="text-accent text-sm font-montserrat">Scroll</span>
          <svg
            className="w-6 h-6 text-accent"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    </section>
  )
}
