import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const posts = [
  {
    title: "What to Eat After a Root Canal in the First 48 Hours",
    excerpt: "Simple food choices, pain-control tips, and aftercare advice for a comfortable recovery.",
    category: "Recovery",
  },
  {
    title: "Braces or Clear Aligners: Which Option Fits Your Routine?",
    excerpt: "A practical comparison for students, professionals, and adults planning orthodontic treatment.",
    category: "Orthodontics",
  },
  {
    title: "Why Bengaluru Families Should Not Delay Preventive Dental Visits",
    excerpt: "How regular cleanings and check-ups help avoid costly treatments later.",
    category: "Prevention",
  },
];

const BlogSection = () => {
  return (
    <section id="blog" className="py-24 bg-accent">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">Oral Health Tips</h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Useful guidance from the clinic to help you make better decisions between appointments.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group p-6 rounded-2xl bg-background border border-transparent hover:border-border transition-all hover:shadow-lg cursor-pointer"
            >
              <span className="inline-block text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full mb-4">
                {post.category}
              </span>
              <h3 className="text-lg font-semibold text-secondary mb-2 group-hover:text-primary transition-colors">
                {post.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-4">{post.excerpt}</p>
              <span className="inline-flex items-center text-sm font-medium text-primary gap-1">
                Read More <ArrowRight className="h-3 w-3" />
              </span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
