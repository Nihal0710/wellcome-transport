'use client'

import { CheckCircle2, Clock, Globe, Shield } from 'lucide-react'

const trustItems = [
  {
    icon: Shield,
    title: '20+ Years Experience',
    description: 'Proven track record since 2000',
  },
  {
    icon: Clock,
    title: 'On-Time Delivery',
    description: '99.5% delivery success rate',
  },
  {
    icon: Globe,
    title: 'Nationwide Network',
    description: '20+ cities across India',
  },
  {
    icon: CheckCircle2,
    title: 'Trusted by Top Companies',
    description: 'Partner with industry leaders',
  },
]

export default function TrustBar() {
  return (
    <section className="relative bg-gradient-to-b from-background to-secondary/20 py-16 md:py-20 border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustItems.map((item, idx) => {
            const Icon = item.icon
            return (
              <div
                key={idx}
                className="flex items-start gap-4 p-6 rounded-xl hover:bg-secondary/30 transition-colors duration-300 group"
              >
                <div className="flex-shrink-0">
                  <Icon className="w-8 h-8 text-accent group-hover:scale-110 transition-transform" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-montserrat font-semibold text-white text-sm md:text-base mb-1">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-xs md:text-sm font-inter">
                    {item.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
