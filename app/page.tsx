import { HeroSection } from "@/components/home/hero-section"
import { FeaturedDishes } from "@/components/home/featured-dishes"
import { MenuCategories } from "@/components/home/menu-categories"
import { ChefSpecial } from "@/components/home/chef-special"
import { Testimonials } from "@/components/home/testimonials"
import { Gallery } from "@/components/home/gallery"
import { SpecialOffers } from "@/components/home/special-offers"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedDishes />
      <MenuCategories />
      <ChefSpecial />
      <Testimonials />
      <Gallery />
      <SpecialOffers />
    </>
  )
}
