"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { 
  Calendar, 
  Clock, 
  Users, 
  User, 
  Mail, 
  Phone, 
  MessageSquare,
  Check,
  X,
  Sparkles
} from "lucide-react"
import { Button } from "@/components/ui/button"

const timeSlots = [
  "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM",
  "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM"
]

const guestOptions = [1, 2, 3, 4, 5, 6, 7, 8, "9+"]

export default function ReservationPage() {
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "",
    specialRequests: "",
  })
  const [showConfirmation, setShowConfirmation] = React.useState(false)
  const [isSubmitting, setIsSubmitting] = React.useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))
    
    setIsSubmitting(false)
    setShowConfirmation(true)
  }

  const isFormValid = formData.name && formData.email && formData.phone && 
    formData.date && formData.time && formData.guests

  // Get minimum date (today)
  const today = new Date().toISOString().split("T")[0]

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-secondary">
        <div className="absolute inset-0 bg-[url('/images/interior-1.jpg')] bg-cover bg-center opacity-10" />
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="text-gold text-sm font-medium tracking-[0.3em] uppercase">
              Book Your Experience
            </span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mt-4 mb-6 text-secondary-foreground">
              Make a <span className="text-gold">Reservation</span>
            </h1>
            <p className="text-secondary-foreground/70 text-lg leading-relaxed">
              Reserve your table and prepare for an unforgettable culinary journey. 
              We recommend booking at least 48 hours in advance for the best experience.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Reservation Form Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Personal Details */}
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-foreground mb-6">
                    Personal Details
                  </h3>
                  <div className="space-y-4">
                    {/* Name */}
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <input
                        type="text"
                        name="name"
                        placeholder="Full Name *"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full pl-12 pr-4 py-4 bg-card border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all"
                      />
                    </div>

                    {/* Email */}
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <input
                        type="email"
                        name="email"
                        placeholder="Email Address *"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full pl-12 pr-4 py-4 bg-card border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all"
                      />
                    </div>

                    {/* Phone */}
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <input
                        type="tel"
                        name="phone"
                        placeholder="Phone Number *"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="w-full pl-12 pr-4 py-4 bg-card border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* Reservation Details */}
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-foreground mb-6">
                    Reservation Details
                  </h3>
                  <div className="space-y-6">
                    {/* Date */}
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Select Date *
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
                        <input
                          type="date"
                          name="date"
                          min={today}
                          value={formData.date}
                          onChange={handleInputChange}
                          required
                          className="w-full pl-12 pr-4 py-4 bg-card border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all cursor-pointer"
                        />
                      </div>
                    </div>

                    {/* Time Slots */}
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Select Time *
                      </label>
                      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                        {timeSlots.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setFormData({ ...formData, time: slot })}
                            className={`flex items-center justify-center gap-2 px-3 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                              formData.time === slot
                                ? "bg-gold text-secondary"
                                : "bg-muted text-foreground hover:bg-gold/20"
                            }`}
                          >
                            <Clock className="w-4 h-4" />
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Guests */}
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Number of Guests *
                      </label>
                      <div className="flex flex-wrap gap-3">
                        {guestOptions.map((num) => (
                          <button
                            key={num}
                            type="button"
                            onClick={() => setFormData({ ...formData, guests: String(num) })}
                            className={`flex items-center justify-center gap-2 w-14 h-14 rounded-xl font-medium transition-all duration-300 ${
                              formData.guests === String(num)
                                ? "bg-gold text-secondary"
                                : "bg-muted text-foreground hover:bg-gold/20"
                            }`}
                          >
                            <Users className="w-4 h-4" />
                            {num}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Special Requests */}
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Special Requests (Optional)
                      </label>
                      <div className="relative">
                        <MessageSquare className="absolute left-4 top-4 w-5 h-5 text-muted-foreground" />
                        <textarea
                          name="specialRequests"
                          placeholder="Allergies, dietary restrictions, special occasions..."
                          value={formData.specialRequests}
                          onChange={handleInputChange}
                          rows={4}
                          className="w-full pl-12 pr-4 py-4 bg-card border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all resize-none"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={!isFormValid || isSubmitting}
                  className="w-full bg-gold hover:bg-gold-dark text-secondary font-semibold py-6 text-lg rounded-xl transition-all duration-300 gold-glow disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-5 h-5 border-2 border-secondary border-t-transparent rounded-full"
                      />
                      Processing...
                    </span>
                  ) : (
                    "Confirm Reservation"
                  )}
                </Button>
              </form>
            </motion.div>

            {/* Information Panel */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              {/* Image */}
              <div className="relative h-80 rounded-2xl overflow-hidden">
                <Image
                  src="/images/interior-1.jpg"
                  alt="Restaurant Interior"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-white font-serif text-xl">
                    Experience luxury dining at its finest
                  </p>
                </div>
              </div>

              {/* Info Cards */}
              <div className="bg-card rounded-2xl p-8 border border-border">
                <h3 className="font-serif text-xl font-semibold text-card-foreground mb-6">
                  Reservation Policy
                </h3>
                <ul className="space-y-4 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                    <span>Reservations are confirmed via email within 2 hours</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                    <span>Please arrive 10 minutes before your reservation time</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                    <span>Tables are held for 15 minutes after reservation time</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                    <span>For groups larger than 8, please contact us directly</span>
                  </li>
                </ul>
              </div>

              <div className="bg-secondary rounded-2xl p-8">
                <h3 className="font-serif text-xl font-semibold text-secondary-foreground mb-4">
                  Dress Code
                </h3>
                <p className="text-secondary-foreground/70 mb-4">
                  We maintain an elegant atmosphere. Smart casual to formal attire is 
                  required. Gentlemen are encouraged to wear jackets.
                </p>
                <div className="pt-4 border-t border-secondary-foreground/10">
                  <p className="text-sm text-secondary-foreground/60">
                    Need assistance? Call us at{" "}
                    <a href="tel:+8303319119" className="text-gold hover:underline">
                      +91 8303319119
                    </a>
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Confirmation Modal */}
      <AnimatePresence>
        {showConfirmation && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowConfirmation(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="bg-card rounded-3xl p-8 md:p-12 max-w-md w-full shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setShowConfirmation(false)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Content */}
              <div className="text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", delay: 0.2 }}
                  className="w-20 h-20 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-6"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", delay: 0.4 }}
                  >
                    <Sparkles className="w-10 h-10 text-gold" />
                  </motion.div>
                </motion.div>

                <h3 className="font-serif text-2xl md:text-3xl font-bold text-card-foreground mb-4">
                  Reservation Confirmed!
                </h3>
                
                <p className="text-muted-foreground mb-6">
                  Thank you, <span className="text-foreground font-semibold">{formData.name}</span>! 
                  Your reservation has been confirmed.
                </p>

                <div className="bg-muted rounded-xl p-4 mb-6 text-left">
                  <div className="flex items-center gap-3 mb-2">
                    <Calendar className="w-5 h-5 text-gold" />
                    <span className="text-foreground">{formData.date}</span>
                  </div>
                  <div className="flex items-center gap-3 mb-2">
                    <Clock className="w-5 h-5 text-gold" />
                    <span className="text-foreground">{formData.time}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Users className="w-5 h-5 text-gold" />
                    <span className="text-foreground">{formData.guests} Guest{Number(formData.guests) > 1 ? "s" : ""}</span>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground mb-6">
                  A confirmation email has been sent to{" "}
                  <span className="text-gold">{formData.email}</span>
                </p>

                <Button
                  onClick={() => setShowConfirmation(false)}
                  className="bg-gold hover:bg-gold-dark text-secondary font-semibold px-8 py-3 rounded-full transition-all duration-300"
                >
                  Done
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
