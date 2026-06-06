import Hero from "../components/Hero";
import FeaturedDishes from "../components/FeaturedDishes";
import StatsSection from "../components/StatsSection";
import AboutSection from "../components/AboutSection";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";
import DarkModeToggle from "../components/DarkModeToggle";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedDishes />
      <StatsSection />
      <AboutSection />
      <Testimonials />
      <Footer />
      <DarkModeToggle />
    </>
  );
}