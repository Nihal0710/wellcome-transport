'use client'

import { Phone, MapPin } from 'lucide-react'
import { useState, useEffect } from 'react'

const locations = [
  {
    city: 'Indore',
    state: 'Madhya Pradesh',
    address: 'Main Office, Indore',
    phone: '+91-XXXXXXXXXX',
  },
  {
    city: 'Delhi',
    state: 'National Capital',
    address: 'Delhi Distribution Center',
    phone: '+91-XXXXXXXXXX',
  },
  {
    city: 'Mumbai',
    state: 'Maharashtra',
    address: 'Mumbai Hub',
    phone: '+91-XXXXXXXXXX',
  },
  {
    city: 'Bangalore',
    state: 'Karnataka',
    address: 'South India Center',
    phone: '+91-XXXXXXXXXX',
  },
  {
    city: 'Chennai',
    state: 'Tamil Nadu',
    address: 'Chennai Operations',
    phone: '+91-XXXXXXXXXX',
  },
  {
    city: 'Wazirpur',
    state: 'Delhi',
    address: 'Delhi North Branch',
    phone: '+91-XXXXXXXXXX',
  },
  {
    city: 'Shahdara',
    state: 'Delhi',
    address: 'Delhi East Branch',
    phone: '+91-XXXXXXXXXX',
  },
  {
    city: 'Hyderabad',
    state: 'Telangana',
    address: 'Hyderabad Terminal',
    phone: '+91-XXXXXXXXXX',
  },
]

export default function Locations() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true)
      }
    })

    const element = document.getElementById('locations-section')
    if (element) observer.observe(element)

    return () => {
      if (element) observer.unobserve(element)
    }
  }, [])

  return (
    <section id="locations-section" className="relative py-20 md:py-28 bg-gradient-to-b from-background to-secondary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-accent/10 border border-accent text-accent rounded-full text-sm font-montserrat font-semibold mb-6">
            Our Presence
          </span>
          <h2 className="text-4xl md:text-5xl font-montserrat font-bold text-white mb-6 text-balance">
            Offices Across India
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto font-inter">
            Connected operations in major cities for seamless logistics coverage
          </p>
        </div>

        {/* Locations Grid */}
        <div id="locations-section" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {locations.map((location, idx) => (
            <div
              key={idx}
              className={`premium-card p-6 rounded-xl hover-lift transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{
                transitionDelay: `${idx * 50}ms`,
              }}
            >
              {/* City Header */}
              <div className="mb-4 pb-4 border-b border-border">
                <h3 className="text-xl font-montserrat font-bold text-accent mb-1">
                  {location.city}
                </h3>
                <p className="text-sm text-muted-foreground font-inter">{location.state}</p>
              </div>

              {/* Details */}
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-gray-400 font-inter">{location.address}</p>
                </div>
                <a
                  href={`tel:${location.phone}`}
                  className="flex items-center gap-3 text-accent hover:text-white transition-colors group"
                >
                  <Phone className="w-5 h-5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                  <span className="text-sm font-inter font-semibold">{location.phone}</span>
                </a>
              </div>

              {/* Quick Actions */}
              <div className="mt-4 pt-4 border-t border-border space-y-2">
                <a
                  href={`tel:${location.phone}`}
                  className="block w-full text-center py-2 rounded-lg bg-secondary hover:bg-accent hover:text-background transition-colors text-xs font-montserrat font-semibold"
                >
                  Call Now
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
