'use client'

import { Phone, MessageCircle, X } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function FloatingButtons() {
  const [isOpen, setIsOpen] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Show floating buttons after a short delay
    const timer = setTimeout(() => setIsVisible(true), 1000)
    return () => clearTimeout(timer)
  }, [])

  const buttons = [
    {
      icon: Phone,
      label: 'Call',
      href: 'tel:+91-7509778014',
      color: 'bg-blue-600 hover:bg-blue-700',
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      href: 'https://wa.me/917509778014',
      color: 'bg-green-600 hover:bg-green-700',
      target: '_blank',
    },
  ]

  return (
    <>
      {/* Floating Action Buttons */}
      <div
        className={`fixed bottom-8 right-8 z-40 transition-all duration-300 ${
          isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
        }`}
      >
        {/* Main Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-16 h-16 rounded-full bg-accent text-background shadow-xl hover:bg-white transition-all flex items-center justify-center mb-4 hover:shadow-[0_0_30px_rgba(212,175,55,0.5)]"
          title="Quick Contact"
        >
          {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
        </button>

        {/* Secondary Buttons */}
        {isOpen && (
          <div className="absolute bottom-20 right-0 space-y-3 animate-in fade-in zoom-in duration-200">
            {buttons.map((button, idx) => {
              const Icon = button.icon
              return (
                <a
                  key={idx}
                  href={button.href}
                  target={button.target || '_self'}
                  rel={button.target ? 'noopener noreferrer' : undefined}
                  className={`flex items-center gap-3 px-4 py-3 rounded-full ${button.color} text-white shadow-lg hover:shadow-xl transition-all w-full whitespace-nowrap`}
                  title={button.label}
                >
                  <Icon size={20} />
                  <span className="font-inter font-semibold text-sm">{button.label}</span>
                </a>
              )
            })}
          </div>
        )}
      </div>

      {/* Backdrop when menu is open */}
      {isOpen && (
        <button
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/20 z-30"
          aria-label="Close menu"
        ></button>
      )}
    </>
  )
}
