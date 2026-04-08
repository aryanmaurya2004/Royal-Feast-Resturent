"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Award, Users, ChefHat, Clock, Utensils, Star, Heart, Leaf } from "lucide-react"

const stats = [
  { icon: Award, value: "15+", label: "Michelin Stars" },
  { icon: Users, value: "50K+", label: "Happy Guests" },
  { icon: ChefHat, value: "25+", label: "Expert Chefs" },
  { icon: Clock, value: "30+", label: "Years of Excellence" },
]

const values = [
  {
    icon: Utensils,
    title: "Culinary Excellence",
    description: "Every dish is crafted with precision, using the finest ingredients sourced from around the world.",
  },
  {
    icon: Heart,
    title: "Passion for Service",
    description: "Our dedicated team ensures every guest feels like royalty from the moment they arrive.",
  },
  {
    icon: Leaf,
    title: "Sustainability",
    description: "We are committed to sustainable practices, supporting local farmers and reducing our environmental footprint.",
  },
  {
    icon: Star,
    title: "Innovation",
    description: "Constantly pushing culinary boundaries while respecting timeless traditions and techniques.",
  },
]

const team = [
  {
    name: "Alexander Laurent",
    role: "Executive Chef",
    image: "/images/chef.jpg",
    description: "25+ years of culinary mastery",
  },
  {
    name: "Isabella Romano",
    role: "Pastry Chef",
    image: "/images/chef.jpg",
    description: "Award-winning dessert artistry",
  },
  {
    name: "Marcus Chen",
    role: "Head Sommelier",
    image: "/images/chef.jpg",
    description: "Master of wine pairings",
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-24 bg-secondary overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/hero-bg.jpg')] bg-cover bg-center opacity-10" />
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="text-gold text-sm font-medium tracking-[0.3em] uppercase">
              Our Story
            </span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mt-4 mb-6 text-secondary-foreground">
              About <span className="text-gold">Royal Feast</span>
            </h1>
            <p className="text-secondary-foreground/70 text-lg leading-relaxed">
              A legacy of culinary excellence, where every dish tells a story and every 
              moment becomes a cherished memory.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative h-[500px] rounded-2xl overflow-hidden">
                <Image
                  src="/images/about-story.jpg"
                  alt="Royal Feast Restaurant"
                  fill
                  className="object-cover"
                />
              </div>
              {/* Floating Element */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="absolute -bottom-8 -right-8 bg-gold rounded-2xl p-6 shadow-xl"
              >
                <p className="text-secondary font-serif text-4xl font-bold">1994</p>
                <p className="text-secondary/80 text-sm">Established</p>
              </motion.div>
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-gold text-sm font-medium tracking-[0.3em] uppercase">
                Our Journey
              </span>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6 text-balance">
                A Legacy of <span className="text-gold">Culinary</span> Excellence
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Founded in 1994 by renowned chef Henri DuPont, Royal Feast began as a small 
                  bistro in the heart of Manhattan. What started as a passion project quickly 
                  evolved into one of the most celebrated fine dining establishments in the world.
                </p>
                <p>
                  Our philosophy is simple: source the finest ingredients, honor traditional 
                  techniques while embracing innovation, and create an atmosphere where every 
                  guest feels like royalty.
                </p>
                <p>
                  Today, under the leadership of Executive Chef Alexander Laurent, we continue 
                  to push the boundaries of culinary artistry while staying true to our 
                  founding principles of excellence, hospitality, and unforgettable experiences.
                </p>
              </div>
              <Link href="/reservation" className="inline-block mt-8">
                <Button
                  size="lg"
                  className="bg-gold hover:bg-gold-dark text-secondary font-semibold px-8 py-6 rounded-full transition-all duration-300 gold-glow"
                >
                  Experience Our Legacy
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gold/10 mb-4">
                  <stat.icon className="w-8 h-8 text-gold" />
                </div>
                <p className="font-serif text-4xl md:text-5xl font-bold text-gold mb-2">
                  {stat.value}
                </p>
                <p className="text-secondary-foreground/70">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-gold text-sm font-medium tracking-[0.3em] uppercase">
              What We Stand For
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6">
              Our <span className="text-gold">Values</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <div className="bg-card rounded-2xl p-8 h-full border border-border/50 transition-all duration-300 hover:border-gold/50 hover:shadow-xl hover:shadow-gold/5">
                  <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors">
                    <value.icon className="w-7 h-7 text-gold" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-card-foreground mb-3">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-gold text-sm font-medium tracking-[0.3em] uppercase">
              The Culinary Artists
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6 text-secondary-foreground">
              Meet Our <span className="text-gold">Team</span>
            </h2>
            <p className="max-w-2xl mx-auto text-secondary-foreground/70">
              Behind every exceptional dish is a team of passionate professionals dedicated 
              to crafting unforgettable experiences.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="group"
              >
                <div className="relative overflow-hidden rounded-2xl">
                  <div className="relative h-80">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="font-serif text-xl font-semibold text-white">
                      {member.name}
                    </h3>
                    <p className="text-gold font-medium">{member.role}</p>
                    <p className="text-white/70 text-sm mt-1">{member.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative bg-secondary rounded-3xl p-12 md:p-16 text-center overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-72 h-72 bg-gold/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange/5 rounded-full blur-3xl" />
            
            <div className="relative z-10">
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-secondary-foreground mb-6 text-balance">
                Ready to Experience <span className="text-gold">Royal Feast</span>?
              </h2>
              <p className="text-secondary-foreground/70 text-lg mb-8 max-w-2xl mx-auto">
                Join us for an unforgettable dining experience where culinary artistry 
                meets impeccable hospitality.
              </p>
              <Link href="/reservation">
                <Button
                  size="lg"
                  className="bg-gold hover:bg-gold-dark text-secondary font-semibold px-10 py-6 text-lg rounded-full transition-all duration-300 gold-glow"
                >
                  Reserve Your Table
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
