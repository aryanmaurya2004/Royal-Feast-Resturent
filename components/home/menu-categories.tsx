"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { Leaf, Drumstick, Wine, Cake } from "lucide-react"

const categories = [
  { id: "veg", label: "Vegetarian", icon: Leaf },
  { id: "non-veg", label: "Non-Veg", icon: Drumstick },
  { id: "drinks", label: "Drinks", icon: Wine },
  { id: "desserts", label: "Desserts", icon: Cake },
]

const menuItems = {
  veg: [
    { name: "Truffle Mushroom Risotto", price: "$42", description: "Arborio rice with wild mushrooms and white truffle oil" },
    { name: "Garden Harvest Salad", price: "$28", description: "Organic greens with edible flowers and champagne vinaigrette" },
    { name: "Roasted Vegetable Tower", price: "$38", description: "Seasonal vegetables with balsamic glaze and herb pesto" },
  ],
  "non-veg": [
    { name: "Wagyu Beef Tenderloin", price: "$145", description: "A5 Japanese Wagyu with foie gras and black truffle" },
    { name: "Duck Confit", price: "$68", description: "Slow-cooked duck leg with cherry reduction and potato gratin" },
    { name: "Lamb Rack", price: "$85", description: "Herb-crusted rack with mint jus and roasted vegetables" },
  ],
  drinks: [
    { name: "Vintage Champagne", price: "$95", description: "Dom Pérignon 2012, perfectly chilled" },
    { name: "Royal Signature Cocktail", price: "$28", description: "Gold-infused gin with elderflower and champagne" },
    { name: "Aged Single Malt", price: "$45", description: "18-year Macallan, served neat with spring water" },
  ],
  desserts: [
    { name: "Gold Leaf Tiramisu", price: "$24", description: "Classic Italian dessert with 24k gold leaf finish" },
    { name: "Crème Brûlée", price: "$18", description: "Madagascar vanilla bean with caramelized sugar crust" },
    { name: "Chocolate Symphony", price: "$32", description: "Five textures of Valrhona chocolate with raspberry" },
  ],
}

export function MenuCategories() {
  const [activeCategory, setActiveCategory] = React.useState("veg")

  return (
    <section className="py-24 bg-secondary">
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
            Our Menu
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mt-4 mb-6 text-secondary-foreground text-balance">
            Explore by <span className="text-gold">Category</span>
          </h2>
          <p className="max-w-2xl mx-auto text-secondary-foreground/70 text-lg leading-relaxed">
            From exquisite vegetarian creations to premium cuts, discover dishes that 
            tantalize every palate.
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <motion.button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  activeCategory === category.id
                    ? "bg-gold text-secondary shadow-lg gold-glow"
                    : "bg-secondary-foreground/10 text-secondary-foreground hover:bg-gold/20"
                }`}
              >
                <Icon className="w-5 h-5" />
                {category.label}
              </motion.button>
            )
          })}
        </motion.div>

        {/* Menu Items */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative h-[400px] lg:h-full min-h-[400px] rounded-2xl overflow-hidden"
          >
            <Image
              src="/images/interior-1.jpg"
              alt="Restaurant interior"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8">
              <p className="text-white/80 text-sm uppercase tracking-widest mb-2">Exquisite Dining</p>
              <p className="text-white font-serif text-2xl">
                Where Every Meal Becomes a Memory
              </p>
            </div>
          </motion.div>

          {/* Right Column - Menu Items */}
          <div className="space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {menuItems[activeCategory as keyof typeof menuItems].map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="group bg-card rounded-xl p-6 transition-all duration-300 hover:shadow-lg hover:shadow-gold/10"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="font-serif text-xl font-semibold text-card-foreground group-hover:text-gold transition-colors">
                          {item.name}
                        </h3>
                        <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                      <span className="text-gold font-bold text-xl shrink-0">
                        {item.price}
                      </span>
                    </div>
                    <div className="mt-4 h-0.5 bg-gradient-to-r from-gold/50 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
