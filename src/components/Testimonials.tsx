import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    text: "SmileCraft completely transformed my smile. The entire experience was painless and the staff was incredibly welcoming.",
    rating: 5,
    procedure: "Teeth Whitening",
  },
  {
    name: "Michael Chen",
    text: "I was terrified of the dentist until I visited Dr. Mitchell. Now I actually look forward to my appointments!",
    rating: 5,
    procedure: "Root Canal",
  },
  {
    name: "Emily Rodriguez",
    text: "The invisible aligners changed my life. Professional, efficient, and the results speak for themselves.",
    rating: 5,
    procedure: "Aligners",
  },
  {
    name: "David Kim",
    text: "Best dental implant experience. The technology they use is truly state-of-the-art. Highly recommend.",
    rating: 5,
    procedure: "Dental Implants",
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">Patient Stories</h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Real experiences from real patients who trust SmileCraft with their smiles.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-card border border-border hover:shadow-lg transition-shadow"
            >
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">"{t.text}"</p>
              <div>
                <div className="font-semibold text-secondary text-sm">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.procedure}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
