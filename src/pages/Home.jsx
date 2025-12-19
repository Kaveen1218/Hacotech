import { Hero } from "../components/sections/hero"
import WhyChooseUs from "../components/sections/why-choose-us"
import Services from "../components/sections/services"
import { FeaturedProjects } from "../components/sections/featured-projects"
import { Testimonials } from "../components/sections/testimonials"
import { Contact } from "../components/sections/contact"
import { Footer } from "../components/sections/footer"

export default function Home() {
  return (
    <>
      <Hero />
      <WhyChooseUs />
      <Services />
      <FeaturedProjects />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  )
}
