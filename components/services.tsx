'use client'

import { Truck, Package, Warehouse, Zap } from 'lucide-react'
import { useEffect, useState } from 'react'

const services = [
  {
    icon: Truck,
    title: 'Full Truck Load',
    description: 'Dedicated truck for your complete shipment with direct routing and priority handling.',
  },
  {
    icon: Package,
    title: 'Part Load Services',
    description: 'Cost-effective shared space solutions for smaller shipments with guaranteed safety.',
  },
  {
    icon: Warehouse,
    title: 'Warehousing Solutions',
    description: 'Secure storage facilities with modern inventory management and quick access.',
  },
  {
    icon: Zap,
    title: 'Express 2-Day Delivery',
    description: 'Fast-track delivery for urgent shipments across major Indian cities.',
  },
]

export default function Services() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true)
      }
    })

    const element = document.getElementById('services-section')
    if (element) observer.observe(element)

    return () => {
      if (element) observer.unobserve(element)
    }
  }, [])

  return (
    <section id="services" className="relative py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <div className="inline-block mb-6">
            <span className="px-4 py-2 bg-accent/10 border border-accent text-accent rounded-full text-sm font-montserrat font-semibold">
              Our Services
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-montserrat font-bold text-white mb-6 text-balance">
            Comprehensive Logistics Solutions
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto font-inter">
            From full truckload shipments to warehousing, we offer end-to-end logistics services tailored to your needs.
          </p>
        </div>

        {/* Services Grid */}
        <div id="services-section" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => {
            const Icon = service.icon
            return (
              <div
                key={idx}
                className={`premium-card p-8 rounded-2xl group hover-lift transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{
                  transitionDelay: `${idx * 100}ms`,
                }}
              >
                {/* Icon */}
                <div className="mb-6 inline-flex p-4 bg-accent/10 rounded-xl group-hover:bg-accent/20 transition-colors">
                  <Icon className="w-8 h-8 text-accent" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-montserrat font-bold text-white mb-3 group-hover:text-accent transition-colors">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-sm leading-relaxed font-inter mb-6">
                  {service.description}
                </p>

                {/* Arrow */}
                <div className="inline-flex items-center text-accent opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-0 group-hover:translate-x-1">
                  <span className="text-sm font-montserrat font-semibold">Learn more</span>
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
