import { motion } from "framer-motion";
import ba1 from "@/assets/before-after-1.jpg";
import ba2 from "@/assets/before-after-2.jpg";
import ba4 from "@/assets/before-after-4.jpg";

const transformations = [
  { image: ba1, procedure: "Whitening + Veneers", description: "Discolored teeth transformed into a bright, aligned smile" },
  { image: ba2, procedure: "Clear Aligners", description: "Crowded teeth corrected for a straight, confident smile" },
  { image: ba4, procedure: "Smile Whitening", description: "Stained teeth restored to a cleaner, brighter look" },
];

const BeforeAfterGallery = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">Smile Transformations</h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Real smile improvements from treatments planned at our Bengaluru clinic.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {transformations.map((t, i) => (
            <motion.div
              key={t.procedure}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl overflow-hidden border border-border hover:shadow-lg transition-shadow"
            >
              <img
                src={t.image}
                alt={`Before and after ${t.procedure} at SmileCraft Dental Studio`}
                className="w-full h-56 object-cover"
                loading="lazy"
              />
              <div className="p-5 bg-card">
                <div className="text-base font-semibold text-secondary">{t.procedure}</div>
                <div className="text-sm text-muted-foreground mt-1">{t.description}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BeforeAfterGallery;
