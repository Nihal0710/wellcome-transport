'use client'

import { Phone, MapPin } from 'lucide-react'
import { useState, useEffect } from 'react'

const locations = [
  {
    city: 'Indore',
    state: 'Madhya Pradesh',
    address: 'Main Office, Indore',
    phone: '+91-7509778014',
  },
  {
    city: 'ULHASNAGAR',
    state: 'Maharashtra',
    address: 'ULHASNAGAR Distribution Center',
    phone: '+91-7509778032',
  },
  {
    city: 'Wazirpur',
    state: 'Delhi',
    address: 'Delhi North Branch',
    phone: '+91-7509778011',
  },
  {
    city: 'KHEDA OFFICE',
    state: 'Delhi',
    address: 'KHEDA OFFICE',
    phone: '+91-7509778022',
  },
  {
    city: 'SADAR BAZAR',
    state: 'DELHI',
    address: 'Near Westend Cinema',
    phone: '+91-9811807974',
  },
  {
    city: 'SHAHDARA',
    state: 'Delhi',
    address: 'Jhilmil 10/8, A-block, Near Post Office',
    phone: '+91-9871009368',
  },
  {
    city: 'DAYABASTI',
    state: 'Delhi',
    address: 'Delhi North Branch',
    phone: '+91-9310019112',
  },
  {
    city: 'GANDHI NAGAR',
    state: 'Delhi',
    address: '9 / 2 4 0 0 , Main Road, Near Sardar Tent House, Kailash Nagar Main Road',
    phone: '+91-7509778003',
  },
  {
    city: 'KASHMIRI GATE',
    state: 'Delhi',
    address: '207, Kamla Market',
    phone: '+91-9810715213',
  },
  {
    city: 'LAJPAT RAI MARKET',
    state: 'Delhi',
    address: '127, New Lajpat Rai Market (CycleMarket) Chandni Chowk',
    phone: '+91-9312256743',
  },
  {
    city: 'KAROL BAGH',
    state: 'Delhi',
    address: '16/4, Gali No. 3,Near Lal Masjid Faiz Road',
    phone: '+91-9278538632',
  },
  {
    city: 'MURADABAD',
    state: 'Delhi',
    address: 'Near Kapoor Company, Tiraha Delhi Road',
    phone: '+91-9359703432',
  },
  {
    city: 'MAYA PURI',
    state: 'Delhi',
    address: 'WS-159, 2nd phase,Mayapuri, New Delhi 110064 Opp. CNG Pump',
    phone: '+91-9212812828',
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
