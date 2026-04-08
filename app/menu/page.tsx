"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { Search, Star, ShoppingBag, Leaf, Drumstick, Wine, Cake, UtensilsCrossed } from "lucide-react"
import { Button } from "@/components/ui/button"

const categories = [
  { id: "all", label: "All", icon: UtensilsCrossed },
  { id: "appetizers", label: "Appetizers", icon: Leaf },
  { id: "mains", label: "Main Course", icon: Drumstick },
  { id: "seafood", label: "Seafood", icon: UtensilsCrossed },
  { id: "drinks", label: "Drinks", icon: Wine },
  { id: "desserts", label: "Desserts", icon: Cake },
]

const menuItems = [
  {
    id: 1,
    name: "Truffle Mushroom Bruschetta",
    description: "Toasted sourdough with wild mushrooms, truffle oil, and parmesan",
    price: 24,
    rating: 4.8,
    image: "/images/appetizer-1.jpg",
    category: "appetizers",
    isVegetarian: true,
    isPopular: true,
  },
  {
    id: 2,
    name: "Wagyu Beef Tenderloin",
    description: "A5 Japanese Wagyu with foie gras, truffle jus, and seasonal vegetables",
    price: 145,
    rating: 5.0,
    image: "/images/dish-1.jpg",
    category: "mains",
    isVegetarian: false,
    isPopular: true,
  },
  {
    id: 3,
    name: "Butter Poached Lobster",
    description: "Maine lobster tail with clarified butter, saffron risotto, and caviar",
    price: 125,
    rating: 4.9,
    image: "/images/dish-2.jpg",
    category: "seafood",
    isVegetarian: false,
    isPopular: true,
  },
  {
    id: 4,
    name: "Molten Chocolate Gold",
    description: "Dark chocolate lava cake with 24k gold leaf, vanilla ice cream, and berry coulis",
    price: 32,
    rating: 4.9,
    image: "/images/dish-3.jpg",
    category: "desserts",
    isVegetarian: true,
    isPopular: false,
  },
  {
    id: 5,
    name: "Pan-Seared Salmon",
    description: "Atlantic salmon with asparagus, microgreens, and citrus beurre blanc",
    price: 68,
    rating: 4.8,
    image: "/images/dish-4.jpg",
    category: "seafood",
    isVegetarian: false,
    isPopular: false,
  },
  {
    id: 6,
    name: "Garden Harvest Bowl",
    description: "Organic quinoa, roasted vegetables, avocado, and tahini dressing",
    price: 38,
    rating: 4.7,
    image: "/images/dish-5.jpg",
    category: "mains",
    isVegetarian: true,
    isPopular: false,
  },
  {
    id: 7,
    name: "Royal Signature Cocktail",
    description: "Gold-infused gin with elderflower, champagne, and edible flowers",
    price: 28,
    rating: 4.9,
    image: "/images/drink-1.jpg",
    category: "drinks",
    isVegetarian: true,
    isPopular: true,
  },
  {
    id: 8,
    name: "Crème Brûlée",
    description: "Madagascar vanilla bean with caramelized sugar crust and fresh berries",
    price: 18,
    rating: 4.8,
    image: "/images/dish-3.jpg",
    category: "desserts",
    isVegetarian: true,
    isPopular: false,
  },
  {
    id: 9,
    name: "Duck Confit",
    description: "Slow-cooked duck leg with cherry reduction and potato gratin",
    price: 68,
    rating: 4.7,
    image: "/images/dish-1.jpg",
    category: "mains",
    isVegetarian: false,
    isPopular: false,
  },
  {
    id: 10,
    name: "Tuna Tartare",
    description: "Fresh bluefin tuna with avocado, sesame, and wonton crisps",
    price: 36,
    rating: 4.8,
    image: "/images/dish-4.jpg",
    category: "appetizers",
    isVegetarian: false,
    isPopular: true,
  },
  {
    id: 11,
    name: "Vintage Champagne",
    description: "Dom Pérignon 2012, perfectly chilled",
    price: 95,
    rating: 5.0,
    image: "/images/drink-1.jpg",
    category: "drinks",
    isVegetarian: true,
    isPopular: false,
  },
  {
    id: 12,
    name: "Lobster Bisque",
    description: "Creamy lobster soup with cognac, crème fraîche, and chives",
    price: 28,
    rating: 4.9,
    image: "/images/dish-2.jpg",
    category: "appetizers",
    isVegetarian: false,
    isPopular: false,
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
}

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = React.useState("all")
  const [searchQuery, setSearchQuery] = React.useState("")
  const [cart, setCart] = React.useState<{ id: number; quantity: number }[]>([])

  const filteredItems = menuItems.filter((item) => {
    const matchesCategory = activeCategory === "all" || item.category === activeCategory
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const addToCart = (itemId: number) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === itemId)
      if (existing) {
        return prev.map((item) =>
          item.id === itemId ? { ...item, quantity: item.quantity + 1 } : item
        )
      }
      return [...prev, { id: itemId, quantity: 1 }]
    })
  }

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-secondary">
        <div className="absolute inset-0 bg-[url('/images/hero-bg.jpg')] bg-cover bg-center opacity-10" />
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <span className="text-gold text-sm font-medium tracking-[0.3em] uppercase">
              Culinary Excellence
            </span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mt-4 mb-6 text-secondary-foreground">
              Our <span className="text-gold">Menu</span>
            </h1>
            <p className="max-w-2xl mx-auto text-secondary-foreground/70 text-lg">
              Explore our carefully curated selection of dishes, crafted with the finest 
              ingredients and culinary expertise.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Filters */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-12">
            {/* Search Bar */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="relative max-w-md w-full"
            >
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search dishes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-card border border-border rounded-full focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all"
              />
            </motion.div>

            {/* Category Tabs */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-wrap gap-3"
            >
              {categories.map((category) => {
                const Icon = category.icon
                return (
                  <button
                    key={category.id}
                    onClick={() => setActiveCategory(category.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                      activeCategory === category.id
                        ? "bg-gold text-secondary"
                        : "bg-muted text-foreground hover:bg-gold/20"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {category.label}
                  </button>
                )
              })}
            </motion.div>
          </div>

          {/* Menu Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory + searchQuery}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {filteredItems.map((item) => (
                <motion.div
                  key={item.id}
                  variants={itemVariants}
                  layout
                  className="group"
                >
                  <div className="bg-card rounded-2xl overflow-hidden shadow-lg transition-all duration-300 hover:shadow-xl hover:shadow-gold/10 h-full flex flex-col">
                    {/* Image */}
                    <div className="relative h-48 overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      
                      {/* Badges */}
                      <div className="absolute top-3 left-3 flex flex-col gap-2">
                        {item.isPopular && (
                          <span className="bg-orange text-white text-xs font-bold px-2 py-1 rounded-full">
                            Popular
                          </span>
                        )}
                        {item.isVegetarian && (
                          <span className="bg-green-600 text-white text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1">
                            <Leaf className="w-3 h-3" />
                            Veg
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5 flex flex-col flex-1">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="font-serif text-lg font-semibold text-card-foreground line-clamp-1">
                          {item.name}
                        </h3>
                        <span className="text-gold font-bold shrink-0">${item.price}</span>
                      </div>

                      <p className="text-muted-foreground text-sm mb-4 line-clamp-2 flex-1">
                        {item.description}
                      </p>

                      <div className="flex items-center justify-between mt-auto">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-gold text-gold" />
                          <span className="text-sm font-medium">{item.rating}</span>
                        </div>

                        <Button
                          size="sm"
                          onClick={() => addToCart(item.id)}
                          className="bg-gold hover:bg-gold-dark text-secondary rounded-full px-4 transition-all duration-300"
                        >
                          <ShoppingBag className="w-4 h-4 mr-1" />
                          Add
                        </Button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Empty State */}
          {filteredItems.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <p className="text-muted-foreground text-lg">
                No dishes found matching your criteria. Try a different search or category.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Floating Cart */}
      {totalItems > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 100 }}
          className="fixed bottom-8 right-8 z-50"
        >
          <Button
            size="lg"
            className="bg-gold hover:bg-gold-dark text-secondary font-semibold rounded-full px-6 shadow-xl gold-glow"
          >
            <ShoppingBag className="w-5 h-5 mr-2" />
            {totalItems} {totalItems === 1 ? "Item" : "Items"}
          </Button>
        </motion.div>
      )}
    </div>
  )
}
