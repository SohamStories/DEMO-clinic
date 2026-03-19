import { motion } from "framer-motion";
import { Sparkles, CircleDot, Smile, HeartPulse } from "lucide-react";

const services = [
  {
    icon: Sparkles,
    title: "Smile Whitening",
    description: "Safe in-clinic whitening to lift stains from tea, coffee, and everyday food habits.",
  },
  {
    icon: CircleDot,
    title: "Dental Implants",
    description: "Long-lasting tooth replacement planned with digital scans for stability and natural function.",
  },
  {
    icon: Smile,
    title: "Braces and Clear Aligners",
    description: "Orthodontic solutions for school students, working professionals, and adult smile corrections.",
  },
  {
    icon: HeartPulse,
    title: "Root Canal and Pain Relief",
    description: "Fast diagnosis and gentle treatment for infected teeth, swelling, and sudden dental pain.",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">Dental Treatments We Offer</h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Practical, modern treatments designed for busy Indian families, professionals, and kids.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group p-6 rounded-2xl bg-card border border-transparent hover:border-border transition-all duration-300 hover:shadow-lg"
            >
              <div className="h-12 w-12 rounded-xl bg-accent flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors">
                <service.icon className="h-6 w-6 text-secondary" strokeWidth={1.5} />
              </div>
              <h3 className="text-lg font-semibold text-secondary mb-2">{service.title}</h3>
              <p className="text-sm text-muted-foreground">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
