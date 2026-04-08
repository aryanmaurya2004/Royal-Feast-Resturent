"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Victoria Sterling",
    role: "Food Critic, The Times",
    content: "Royal Feast redefines luxury dining. Every dish is a masterpiece, every moment an experience. The attention to detail is unparalleled - from the impeccable service to the exquisite presentation.",
    rating: 5,
    image: "VS",
  },
  {
    id: 2,
    name: "James Morrison",
    role: "CEO, Morrison Industries",
    content: "I've dined at the finest restaurants across the globe, but Royal Feast stands in a league of its own. The Wagyu was simply transcendent. This is where I celebrate every milestone.",
    rating: 5,
    image: "JM",
  },
  {
    id: 3,
    name: "Sophia Chen",
    role: "Celebrity Chef",
    content: "As a chef myself, I'm incredibly picky about where I dine. Chef Laurent's creations are innovative yet respectful of tradition. The truffle risotto brought tears to my eyes.",
    rating: 5,
    image: "SC",
  },
  {
    id: 4,
    name: "Michael & Emma",
    role: "Anniversary Celebration",
    content: "We celebrated our 25th anniversary here and it was magical. The private dining room, personalized menu, and exceptional wine pairing made it unforgettable. Pure perfection.",
    rating: 5,
    image: "ME",
  },
]

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = React.useState(0)
  const [direction, setDirection] = React.useState(0)

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
    }),
  }

  const paginate = (newDirection: number) => {
    setDirection(newDirection)
    setCurrentIndex((prevIndex) => {
      let nextIndex = prevIndex + newDirection
      if (nextIndex < 0) nextIndex = testimonials.length - 1
      if (nextIndex >= testimonials.length) nextIndex = 0
      return nextIndex
    })
  }

  // Auto-advance carousel
  React.useEffect(() => {
    const timer = setInterval(() => {
      paginate(1)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  const currentTestimonial = testimonials[currentIndex]

  return (
    <section className="py-24 bg-secondary overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm font-medium tracking-[0.3em] uppercase">
            Testimonials
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mt-4 mb-6 text-secondary-foreground text-balance">
            What Our <span className="text-gold">Guests</span> Say
          </h2>
        </motion.div>

        {/* Testimonial Carousel */}
        <div className="relative max-w-4xl mx-auto">
          {/* Quote Icon */}
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 z-10">
            <Quote className="w-16 h-16 text-gold/20 rotate-180" />
          </div>

          {/* Carousel Content */}
          <div className="relative bg-card rounded-3xl p-8 md:p-12 shadow-xl overflow-hidden min-h-[350px]">
            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="flex flex-col items-center text-center"
              >
                {/* Avatar */}
                <div className="w-20 h-20 rounded-full bg-gold flex items-center justify-center mb-6">
                  <span className="text-2xl font-bold text-secondary">
                    {currentTestimonial.image}
                  </span>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-6">
                  {[...Array(currentTestimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-lg md:text-xl text-card-foreground leading-relaxed mb-8 italic text-pretty">
                  &ldquo;{currentTestimonial.content}&rdquo;
                </p>

                {/* Author Info */}
                <div>
                  <h4 className="font-serif text-xl font-semibold text-card-foreground">
                    {currentTestimonial.name}
                  </h4>
                  <p className="text-muted-foreground text-sm mt-1">
                    {currentTestimonial.role}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <button
              onClick={() => paginate(-1)}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-muted hover:bg-gold/20 flex items-center justify-center transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-6 h-6 text-foreground" />
            </button>
            <button
              onClick={() => paginate(1)}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-muted hover:bg-gold/20 flex items-center justify-center transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-6 h-6 text-foreground" />
            </button>
          </div>

          {/* Pagination Dots */}
          <div className="flex items-center justify-center gap-3 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setDirection(index > currentIndex ? 1 : -1)
                  setCurrentIndex(index)
                }}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "bg-gold w-8"
                    : "bg-gold/30 hover:bg-gold/50"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
