import { motion } from 'motion/react';
import Hero from '../components/Hero';
import LogoMarquee from '../components/LogoMarquee';
import About from '../components/About';
import Services from '../components/Services';
import Portfolio from '../components/Portfolio';
import Team from '../components/Team';
import Testimonials from '../components/Testimonials';
import Pricing from '../components/Pricing';
import Contact from '../components/Contact';

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Hero />
      <LogoMarquee />
      <About />
      <Services />
      <Portfolio />
      <Team />
      <Testimonials />
      <Pricing />
      <Contact />
    </motion.div>
  );
}
