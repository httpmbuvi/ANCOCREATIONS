import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import RateCard from "@/components/RateCard";
import Portfolio from "@/components/Portfolio";
import Testimonials from "@/components/Testimonials";
import Founder from "@/components/Founder";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { useParallax } from "@/hooks/use-parallax";

const Index = () => {
  const aboutParallax = useParallax(0.3);
  const servicesParallax = useParallax(0.4);
  const portfolioParallax = useParallax(0.35);
  const testimonialsParallax = useParallax(0.3);
  const founderParallax = useParallax(0.4);

  return (
    <div className="min-h-screen overflow-hidden">
      <Hero />
      <div 
        ref={aboutParallax.ref}
        style={{ transform: `translateY(${aboutParallax.offset * -0.5}px)` }}
        className="transition-transform duration-100"
      >
        <About />
      </div>
      <div 
        ref={servicesParallax.ref}
        style={{ transform: `translateY(${servicesParallax.offset * -0.3}px)` }}
        className="transition-transform duration-100"
      >
        <Services />
      </div>
      <RateCard />
      <div 
        ref={portfolioParallax.ref}
        style={{ transform: `translateY(${portfolioParallax.offset * -0.4}px)` }}
        className="transition-transform duration-100"
      >
        <Portfolio />
      </div>
      <div 
        ref={testimonialsParallax.ref}
        style={{ transform: `translateY(${testimonialsParallax.offset * -0.35}px)` }}
        className="transition-transform duration-100"
      >
        <Testimonials />
      </div>
      <div 
        ref={founderParallax.ref}
        style={{ transform: `translateY(${founderParallax.offset * -0.3}px)` }}
        className="transition-transform duration-100"
      >
        <Founder />
      </div>
      <Contact />
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
