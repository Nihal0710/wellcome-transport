'use client'

import { useEffect, useState } from 'react'
import { Award, Users, Globe, Zap } from 'lucide-react'

const milestones = [
  {
    year: '2000',
    title: 'Founded',
    description: 'Started with a vision to revolutionize logistics in India',
  },
  {
    year: '2008',
    title: 'Expansion',
    description: 'Expanded operations to 10+ cities across India',
  },
  {
    year: '2015',
    title: 'Technology',
    description: 'Introduced digital tracking and management systems',
  },
  {
    year: '2024',
    title: 'Market Leader',
    description: 'Serving 500+ clients with 50+ vehicles nationwide',
  },
]

const values = [
  {
    icon: Award,
    title: 'Excellence',
    description: 'Committed to highest standards in every delivery',
  },
  {
    icon: Users,
    title: 'Integrity',
    description: 'Honest practices and transparent communication',
  },
  {
    icon: Globe,
    title: 'Reliability',
    description: 'Consistent on-time performance across all routes',
  },
  {
    icon: Zap,
    title: 'Innovation',
    description: 'Continuously improving our logistics solutions',
  },
]

export default function About() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true)
      }
    })

    const element = document.getElementById('about-section')
    if (element) observer.observe(element)

    return () => {
      if (element) observer.unobserve(element)
    }
  }, [])

  return (
    <section id="about" className="relative py-20 md:py-28 bg-gradient-to-b from-background via-secondary/5 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-accent/10 border border-accent text-accent rounded-full text-sm font-montserrat font-semibold mb-6">
            Our Story
          </span>
          <h2 className="text-4xl md:text-5xl font-montserrat font-bold text-white mb-6 text-balance">
            25+ Years of Trust & Excellence
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto font-inter">
            From a modest beginning in 2000 to becoming India's trusted logistics partner, our journey is built on honesty, speed, and reliability.
          </p>
        </div>

        {/* Timeline */}
        <div id="about-section" className="mb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {milestones.map((milestone, idx) => (
              <div
                key={idx}
                className={`premium-card p-8 rounded-2xl border-l-4 border-accent transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{
                  transitionDelay: `${idx * 100}ms`,
                }}
              >
                <div className="text-3xl font-montserrat font-bold text-accent mb-2">{milestone.year}</div>
                <h3 className="text-xl font-montserrat font-bold text-white mb-2">{milestone.title}</h3>
                <p className="text-gray-400 text-sm font-inter">{milestone.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-16">
          <h3 className="text-3xl md:text-4xl font-montserrat font-bold text-white text-center mb-12">
            Our Core Values
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, idx) => {
              const Icon = value.icon
              return (
                <div
                  key={idx}
                  className={`premium-card p-8 rounded-2xl text-center hover-lift transition-all duration-700 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                  style={{
                    transitionDelay: `${(idx + 4) * 100}ms`,
                  }}
                >
                  <div className="inline-flex p-4 bg-accent/10 rounded-xl mb-4">
                    <Icon className="w-8 h-8 text-accent" />
                  </div>
                  <h4 className="text-xl font-montserrat font-bold text-white mb-2">{value.title}</h4>
                  <p className="text-gray-400 text-sm font-inter">{value.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
