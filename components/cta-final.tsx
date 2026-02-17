'use client'

import { Phone, MessageCircle } from 'lucide-react'
import { useEffect, useState } from 'react'

export default function CTAFinal() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="relative py-20 md:py-28 bg-gradient-to-r from-black via-secondary/50 to-black overflow-hidden">
      {/* Accent Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl -mr-48 -mt-48"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
          {/* Badge */}
          <div className="inline-block mb-6">
            <span className="px-4 py-2 bg-accent/10 border border-accent text-accent rounded-full text-sm font-montserrat font-semibold">
              Ready to Move?
            </span>
          </div>

          {/* Main Heading */}
          <h2 className="text-5xl md:text-6xl font-montserrat font-bold text-white mb-6 text-balance leading-tight">
            Need Fast & Reliable Transport?
          </h2>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-gray-300 mb-12 leading-relaxed font-inter text-balance">
            Get a quote in minutes. Our expert team is ready to help with your logistics needs.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+91-XXXXXXXXXX"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-accent text-background rounded-lg hover:bg-white hover:shadow-[0_0_40px_rgba(212,175,55,0.6)] transition-all font-montserrat font-bold text-lg"
            >
              <Phone size={20} />
              Call Now
            </a>
            <a
              href="https://wa.me/91XXXXXXXXXX"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-accent text-accent rounded-lg hover:bg-accent hover:text-background transition-all font-montserrat font-bold text-lg"
            >
              <MessageCircle size={20} />
              WhatsApp Chat
            </a>
          </div>

          {/* Trust Message */}
          <p className="mt-12 text-gray-400 font-inter text-sm">
            📞 Response within 30 minutes • 🚚 24/7 Service Available • 💯 100% Transparent
          </p>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -ml-48 -mb-48 pointer-events-none"></div>
    </section>
  )
}
