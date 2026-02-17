'use client'

import { useState } from 'react'
import { Phone, Mail, MapPin, MessageCircle, Send } from 'lucide-react'

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    pickupLocation: '',
    dropLocation: '',
    message: '',
  })

  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate form submission
    setTimeout(() => {
      setIsLoading(false)
      setIsSubmitted(true)
      setFormData({
        name: '',
        phone: '',
        pickupLocation: '',
        dropLocation: '',
        message: '',
      })

      // Reset success message after 5 seconds
      setTimeout(() => setIsSubmitted(false), 5000)
    }, 1500)
  }

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Head Office',
      details: 'Indore, Madhya Pradesh, India',
    },
    {
      icon: Phone,
      title: 'Phone',
      details: '+91-7509778014',
      href: 'tel:+91-7509778014',
    },
    {
      icon: Mail,
      title: 'Email',
      details: 'wellcometransportindore@gmail.com',
      href: 'mailto:wellcometransportindore@gmail.com',
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      details: 'Chat with us',
      href: 'https://wa.me/917509778014',
    },
  ]

  return (
    <section id="contact" className="relative py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-accent/10 border border-accent text-accent rounded-full text-sm font-montserrat font-semibold mb-6">
            Get in Touch
          </span>
          <h2 className="text-4xl md:text-5xl font-montserrat font-bold text-white mb-6 text-balance">
            Ready to Ship?
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto font-inter">
            Get a quote in minutes or reach out with any questions about our logistics services.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-secondary/50 to-transparent rounded-2xl p-8 border border-border">
              <h3 className="text-2xl font-montserrat font-bold text-white mb-6">Contact Information</h3>
              
              {contactInfo.map((info, idx) => {
                const Icon = info.icon
                const content = (
                  <div key={idx} className="flex items-start gap-4 pb-6 last:pb-0 border-b border-border last:border-b-0">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent/10">
                        <Icon className="h-6 w-6 text-accent" />
                      </div>
                    </div>
                    <div>
                      <h4 className="text-white font-montserrat font-semibold text-sm mb-1">{info.title}</h4>
                      <p className="text-gray-400 text-sm font-inter">{info.details}</p>
                    </div>
                  </div>
                )

                return info.href ? (
                  <a key={idx} href={info.href} className="hover:opacity-80 transition-opacity block">
                    {content}
                  </a>
                ) : (
                  content
                )
              })}
            </div>

            {/* Business Hours */}
            <div className="bg-gradient-to-br from-secondary/50 to-transparent rounded-2xl p-8 border border-border">
              <h3 className="text-lg font-montserrat font-bold text-white mb-4">Business Hours</h3>
              <div className="space-y-3 text-sm font-inter">
                <div className="flex justify-between">
                  <span className="text-gray-400">Monday - Friday</span>
                  <span className="text-white">9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Saturday</span>
                  <span className="text-white">9:00 AM - 2:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Sunday</span>
                  <span className="text-white">Closed</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="premium-card p-8 md:p-10 rounded-2xl">
              {isSubmitted && (
                <div className="mb-6 p-4 bg-accent/10 border border-accent text-accent rounded-lg font-inter text-sm">
                  ✓ Thank you! We'll contact you within 24 hours.
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                {/* Name */}
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-accent transition-colors font-inter"
                />

                {/* Phone */}
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number *"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-accent transition-colors font-inter"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                {/* Pickup Location */}
                <input
                  type="text"
                  name="pickupLocation"
                  placeholder="Pickup Location"
                  value={formData.pickupLocation}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-accent transition-colors font-inter"
                />

                {/* Drop Location */}
                <input
                  type="text"
                  name="dropLocation"
                  placeholder="Drop Location"
                  value={formData.dropLocation}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-accent transition-colors font-inter"
                />
              </div>

              {/* Message */}
              <textarea
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-accent transition-colors font-inter mb-6 resize-none"
              ></textarea>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex-1 px-8 py-3 bg-accent text-background rounded-lg hover:bg-white transition-all font-montserrat font-semibold flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isLoading ? 'Submitting...' : 'Get Quote'}
                  <Send size={16} />
                </button>
                <a
                  href="https://wa.me/917509778014"
                  className="flex-1 px-8 py-3 border-2 border-accent text-accent rounded-lg hover:bg-accent hover:text-background transition-all font-montserrat font-semibold flex items-center justify-center gap-2"
                >
                  <MessageCircle size={16} />
                  WhatsApp
                </a>
              </div>

              <p className="text-muted-foreground text-xs text-center mt-6 font-inter">
                We respect your privacy. Your information is secure with us.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
