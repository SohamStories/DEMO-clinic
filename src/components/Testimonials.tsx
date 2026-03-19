import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Priya Sharma",
    text: "I came in for sensitivity and whitening before my wedding. The team explained every step clearly and the results looked natural in photos.",
    rating: 5,
    procedure: "Smile Whitening",
  },
  {
    name: "Rohit Verma",
    text: "I had a painful toothache on a weekday evening and got treatment the same day. The root canal was much smoother than I expected.",
    rating: 5,
    procedure: "Root Canal",
  },
  {
    name: "Ayesha Khan",
    text: "My aligner journey was well planned around my office schedule, and the follow-ups were always on time. I finally smile confidently.",
    rating: 5,
    procedure: "Aligners",
  },
  {
    name: "Sandeep Nair",
    text: "My father got implants here and the whole process felt organized, caring, and transparent from consultation to final fitting.",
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
          <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">What Our Patients Say</h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Feedback from patients and families who trust SmileCraft for everyday and advanced dental care.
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
