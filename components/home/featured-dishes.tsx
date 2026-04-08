"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Star } from "lucide-react"

const dishes = [
  {
    id: 1,
    name: "Truffle Filet Mignon",
    description: "Prime beef tenderloin with black truffle sauce and seasonal vegetables",
    price: "$89",
    rating: 4.9,
    image: "/images/dish-1.jpg",
    category: "Main Course",
  },
  {
    id: 2,
    name: "Butter Poached Lobster",
    description: "Maine lobster tail with clarified butter and saffron risotto",
    price: "$125",
    rating: 5.0,
    image: "/images/dish-2.jpg",
    category: "Seafood",
  },
  {
    id: 3,
    name: "Molten Chocolate Gold",
    description: "Dark chocolate lava cake with 24k gold leaf and berry coulis",
    price: "$32",
    rating: 4.8,
    image: "/images/dish-3.jpg",
    category: "Dessert",
  },
  {
    id: 4,
    name: "Pan-Seared Salmon",
    description: "Atlantic salmon with asparagus, microgreens and citrus beurre blanc",
    price: "$68",
    rating: 4.9,
    image: "/images/dish-4.jpg",
    category: "Seafood",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
}

export function FeaturedDishes() {
  return (
    <section className="py-24 bg-background">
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
            Culinary Excellence
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mt-4 mb-6 text-balance">
            Featured <span className="text-gold">Dishes</span>
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground text-lg leading-relaxed">
            Discover our chef&apos;s masterpieces, crafted with passion and the finest ingredients 
            from around the world.
          </p>
        </motion.div>

        {/* Dishes Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {dishes.map((dish) => (
            <motion.div
              key={dish.id}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="group"
            >
              <div className="relative bg-card rounded-2xl overflow-hidden shadow-lg transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-gold/10">
                {/* Image Container */}
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={dish.image}
                    alt={dish.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-gold/90 text-secondary text-xs font-semibold px-3 py-1 rounded-full">
                      {dish.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-serif text-xl font-semibold text-card-foreground">
                      {dish.name}
                    </h3>
                    <span className="text-gold font-bold text-lg">{dish.price}</span>
                  </div>
                  
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {dish.description}
                  </p>

                  {/* Rating */}
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-gold text-gold" />
                    <span className="text-sm font-medium text-foreground">{dish.rating}</span>
                    <span className="text-xs text-muted-foreground">/5.0</span>
                  </div>
                </div>

                {/* Hover Glow Effect */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none gold-glow" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
