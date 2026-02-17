'use client'

import { useEffect, useState, useRef } from 'react'

interface Stat {
  value: number
  label: string
  suffix?: string
}

const statsData: Stat[] = [
  { value: 50, label: 'Trucks in Fleet', suffix: '+' },
  { value: 500, label: 'Satisfied Clients', suffix: '+' },
  { value: 20, label: 'Cities Covered', suffix: '+' },
  { value: 20, label: 'Years of Service', suffix: '+' },
]

function AnimatedCounter({ value, duration = 2000 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const elementRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true)
        observer.unobserve(entry.target)
      }
    })

    if (elementRef.current) {
      observer.observe(elementRef.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible) return

    let start = 0
    const increment = value / (duration / 50)
    const timer = setInterval(() => {
      start += increment
      if (start >= value) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 50)

    return () => clearInterval(timer)
  }, [isVisible, value, duration])

  return <div ref={elementRef}>{count}</div>
}

export default function Stats() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true)
      }
    })

    const element = document.getElementById('stats-section')
    if (element) observer.observe(element)

    return () => {
      if (element) observer.unobserve(element)
    }
  }, [])

  return (
    <section id="stats-section" className="relative py-20 md:py-28 bg-background border-y border-border">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -mr-48 -mt-48"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -ml-48 -mb-48"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-montserrat font-bold text-white mb-6 text-balance">
            Our Impact By Numbers
          </h2>
          <p className="text-gray-400 text-lg font-inter max-w-2xl mx-auto">
            Trusted by thousands of businesses across India with proven results
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {statsData.map((stat, idx) => (
            <div
              key={idx}
              className={`premium-card p-8 rounded-2xl text-center transform transition-all duration-700 ${
                isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
              }`}
              style={{
                transitionDelay: `${idx * 100}ms`,
              }}
            >
              <div className="inline-flex items-baseline mb-3">
                <div className="text-5xl md:text-6xl font-montserrat font-bold text-accent">
                  <AnimatedCounter value={stat.value} />
                </div>
                {stat.suffix && (
                  <span className="text-3xl font-montserrat font-bold text-accent ml-1">{stat.suffix}</span>
                )}
              </div>
              <p className="text-gray-400 font-inter text-lg">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
