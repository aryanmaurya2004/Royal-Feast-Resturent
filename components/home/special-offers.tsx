"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Gift, Calendar, Users, Sparkles } from "lucide-react"

const offers = [
  {
    icon: Gift,
    title: "Birthday Special",
    description: "Complimentary dessert and champagne toast on your birthday",
    discount: "Free Dessert",
    code: "BIRTHDAY25",
  },
  {
    icon: Calendar,
    title: "Weekday Lunch",
    description: "3-course lunch menu at special prices, Monday to Thursday",
    discount: "20% Off",
    code: "LUNCH20",
  },
  {
    icon: Users,
    title: "Group Dining",
    description: "Special rates for groups of 8 or more with private dining option",
    discount: "15% Off",
    code: "GROUP15",
  },
]

export function SpecialOffers() {
  return (
    <section className="py-24 bg-secondary relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-orange/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Main Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-gold/10 rounded-full px-4 py-2 mb-6">
            <Sparkles className="w-4 h-4 text-gold" />
            <span className="text-gold text-sm font-medium">Limited Time Offers</span>
          </div>
          
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-secondary-foreground mb-6 text-balance">
            Special <span className="text-gold">Offers</span> &amp; Promotions
          </h2>
          
          <p className="max-w-2xl mx-auto text-secondary-foreground/70 text-lg leading-relaxed">
            Elevate your dining experience with our exclusive offers. 
            Because extraordinary moments deserve extraordinary value.
          </p>
        </motion.div>

        {/* Offers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {offers.map((offer, index) => (
            <motion.div
              key={offer.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group"
            >
              <div className="bg-card rounded-2xl p-8 h-full border border-border/50 transition-all duration-300 hover:border-gold/50 hover:shadow-xl hover:shadow-gold/5">
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors">
                  <offer.icon className="w-7 h-7 text-gold" />
                </div>

                {/* Discount Badge */}
                <span className="inline-block bg-gold text-secondary text-sm font-bold px-3 py-1 rounded-full mb-4">
                  {offer.discount}
                </span>

                {/* Content */}
                <h3 className="font-serif text-2xl font-semibold text-card-foreground mb-3">
                  {offer.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {offer.description}
                </p>

                {/* Code */}
                <div className="bg-muted rounded-lg px-4 py-3">
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">Use Code:</span>
                  <p className="font-mono font-bold text-foreground">{offer.code}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-gold via-gold-light to-gold rounded-2xl p-8 md:p-12"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-secondary mb-2 text-balance">
                Ready to Experience Royal Feast?
              </h3>
              <p className="text-secondary/80">
                Book your table now and embark on a culinary journey like no other.
              </p>
            </div>
            <Link href="/reservation" className="shrink-0">
              <Button
                size="lg"
                className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold px-8 py-6 text-lg rounded-full transition-all duration-300 shadow-xl hover:shadow-2xl"
              >
                Reserve Now
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
