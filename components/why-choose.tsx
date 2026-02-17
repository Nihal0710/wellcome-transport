'use client'

import { CheckCircle } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useState } from 'react'

const reasons = [
  {
    title: 'Transparent Pricing',
    description: 'No hidden charges, clear breakdown of all costs upfront',
  },
  {
    title: 'No Unfair Practices',
    description: 'Ethical business practices with honest communication',
  },
  {
    title: 'Reliable & Fast Delivery',
    description: 'On-time delivery guaranteed with real-time tracking',
  },
  {
    title: 'Strong Client Trust',
    description: 'Built relationships with 500+ satisfied clients across India',
  },
]

export default function WhyChoose() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true)
      }
    })

    const element = document.getElementById('why-choose-section')
    if (element) observer.observe(element)

    return () => {
      if (element) observer.unobserve(element)
    }
  }, [])

  return (
    <section id="why-choose-section" className="relative py-20 md:py-28 bg-gradient-to-b from-secondary/10 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left - Image */}
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="relative w-full h-96 md:h-[500px] rounded-2xl overflow-hidden premium-card">
              <Image
                src="/warehouse.png"
                alt="Wellcome Transport warehouse"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
            </div>
          </div>

          {/* Right - Content */}
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="mb-8">
              <span className="inline-block px-4 py-2 bg-accent/10 border border-accent text-accent rounded-full text-sm font-poppins font-semibold mb-6">
                Why Choose Us
              </span>
              <h2 className="text-4xl md:text-5xl font-poppins font-bold text-white mb-6 text-balance">
                Trusted Partner for Your Logistics Needs
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed font-inter mb-8">
                With over 20 years of experience, we've built our reputation on honesty, speed, and reliability. Every client matters to us.
              </p>
            </div>

            {/* Reasons List */}
            <div className="space-y-4">
              {reasons.map((reason, idx) => (
                <div
                  key={idx}
                  className={`flex gap-4 p-4 rounded-xl hover:bg-secondary/30 transition-all duration-500 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}
                  style={{
                    transitionDelay: `${idx * 100 + 200}ms`,
                  }}
                >
                  <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-poppins font-semibold text-white mb-1">{reason.title}</h3>
                    <p className="text-muted-foreground text-sm font-inter">{reason.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <a
              href="#contact"
              className="inline-flex items-center mt-8 px-8 py-3 bg-accent text-background rounded-lg hover:bg-white transition-all font-poppins font-semibold"
            >
              Get Started Today
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
