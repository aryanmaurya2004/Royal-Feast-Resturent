"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Award, Star, ChefHat } from "lucide-react"

export function ChefSpecial() {
  return (
    <section className="py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Column - Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative h-[500px] lg:h-[600px] rounded-2xl overflow-hidden">
              <Image
                src="/images/chef.jpg"
                alt="Executive Chef"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </div>

            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute -bottom-6 -right-6 lg:right-8 bg-gold rounded-2xl p-6 shadow-xl"
            >
              <div className="flex items-center gap-3">
                <Award className="w-10 h-10 text-secondary" />
                <div>
                  <p className="text-secondary font-bold text-2xl">15+</p>
                  <p className="text-secondary/80 text-sm">Michelin Stars</p>
                </div>
              </div>
            </motion.div>

            {/* Decorative Element */}
            <div className="absolute -z-10 -top-10 -left-10 w-72 h-72 bg-gold/10 rounded-full blur-3xl" />
          </motion.div>

          {/* Right Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="flex items-center gap-2 mb-4">
              <ChefHat className="w-5 h-5 text-gold" />
              <span className="text-gold text-sm font-medium tracking-[0.3em] uppercase">
                Chef&apos;s Special
              </span>
            </div>

            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
              Meet Our <span className="text-gold">Master Chef</span>
            </h2>

            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Chef Alexander Laurent brings over 25 years of culinary expertise to Royal Feast. 
              Trained in the finest kitchens of Paris and Tokyo, his innovative approach to 
              classic cuisine has earned him numerous accolades and a devoted following.
            </p>

            {/* Signature Dish */}
            <div className="bg-muted rounded-2xl p-6 mb-8">
              <div className="flex items-center gap-2 mb-3">
                <Star className="w-5 h-5 fill-gold text-gold" />
                <span className="text-sm font-semibold text-foreground uppercase tracking-wider">
                  Signature Dish
                </span>
              </div>
              <h3 className="font-serif text-2xl font-semibold text-foreground mb-2">
                Golden Truffle Wagyu
              </h3>
              <p className="text-muted-foreground mb-4">
                A5 Wagyu beef adorned with 24k gold leaf, black truffle shavings, 
                and our secret house-made sauce. A once-in-a-lifetime experience.
              </p>
              <div className="flex items-center justify-between">
                <span className="text-gold font-bold text-2xl">$285</span>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                  <span className="text-sm text-muted-foreground ml-2">(248 reviews)</span>
                </div>
              </div>
            </div>

            <Link href="/reservation">
              <Button
                size="lg"
                className="bg-gold hover:bg-gold-dark text-secondary font-semibold px-8 py-6 text-lg rounded-full transition-all duration-300 gold-glow"
              >
                Reserve Your Experience
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
