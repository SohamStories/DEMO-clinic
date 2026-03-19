import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Phone, Shield, Award, Users } from "lucide-react";
import heroImage from "@/assets/hero-clinic.jpg";
import { clinic } from "@/data/clinic";

interface HeroProps {
  onBookAppointment: () => void;
}

const Hero = ({ onBookAppointment }: HeroProps) => {
  const badges = [
    { icon: Shield, label: "Multi-speciality Care" },
    { icon: Award, label: "12+ Years Experience" },
    { icon: Users, label: "8,000+ Smiles Treated" },
  ];

  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      <div className="absolute inset-0 bg-accent" />
      <div
        className="absolute inset-0 opacity-20 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})`, maskImage: "linear-gradient(to left, black 40%, transparent 100%)" }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.2, 0, 0, 1] }}
            className="max-w-[540px]"
          >
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-medium mb-6">
              <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
              {clinic.heroAvailability}
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-secondary leading-[1.1] mb-6">
              Modern Family Dentistry for{" "}
              <span className="text-primary">Bengaluru Smiles</span>
            </h1>

            <p className="text-lg text-muted-foreground mb-8 max-w-md">
              From routine check-ups to smile makeovers and emergency relief, we deliver comfortable dental care with transparent guidance for children, adults, and seniors.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Button variant="hero" size="xl" onClick={onBookAppointment}>
                Book Dental Appointment
              </Button>
              <Button variant="hero-outline" size="xl" asChild>
                <a href={clinic.phoneHref}><Phone className="mr-2 h-5 w-5" /> Call Clinic</a>
              </Button>
            </div>

            <div className="flex flex-wrap gap-6">
              {badges.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon className="h-4 w-4 text-primary" />
                  </div>
                  {label}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.2, 0, 0, 1] }}
            className="hidden lg:block"
          >
            <img
              src={heroImage}
              alt={`${clinic.name} clinic interior with modern dental equipment`}
              className="rounded-2xl shadow-2xl object-cover w-full h-[500px]"
              loading="eager"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
