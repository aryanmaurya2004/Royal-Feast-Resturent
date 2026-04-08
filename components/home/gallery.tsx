"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Eye } from "lucide-react"

const galleryImages = [
  { id: 1, src: "/images/dish-1.jpg", title: "Filet Mignon", category: "Main Course" },
  { id: 2, src: "/images/interior-1.jpg", title: "Dining Hall", category: "Ambiance" },
  { id: 3, src: "/images/dish-2.jpg", title: "Lobster Tail", category: "Seafood" },
  { id: 4, src: "/images/dish-3.jpg", title: "Chocolate Delight", category: "Dessert" },
  { id: 5, src: "/images/interior-2.jpg", title: "The Bar", category: "Ambiance" },
  { id: 6, src: "/images/dish-4.jpg", title: "Seared Salmon", category: "Seafood" },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5 },
  },
}

export function Gallery() {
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
            Visual Journey
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mt-4 mb-6 text-balance">
            Our <span className="text-gold">Gallery</span>
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground text-lg leading-relaxed">
            A glimpse into the world of Royal Feast - where culinary artistry meets 
            elegant ambiance.
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              variants={itemVariants}
              className={`group relative overflow-hidden rounded-2xl cursor-pointer ${
                index === 1 || index === 4 ? "md:row-span-2" : ""
              }`}
            >
              <div className={`relative ${index === 1 || index === 4 ? "h-[500px] lg:h-full" : "h-64 lg:h-80"}`}>
                <Image
                  src={image.src}
                  alt={image.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition-all duration-500" />
                
                {/* Content - Hidden by default, shown on hover */}
                <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 p-6">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileHover={{ scale: 1.1 }}
                    className="w-14 h-14 rounded-full bg-gold/90 flex items-center justify-center mb-4"
                  >
                    <Eye className="w-6 h-6 text-secondary" />
                  </motion.div>
                  <h3 className="font-serif text-xl font-semibold text-white text-center">
                    {image.title}
                  </h3>
                  <span className="text-gold text-sm mt-2">{image.category}</span>
                </div>

                {/* Border Glow */}
                <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-gold/50 transition-all duration-500" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
