import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const posts = [
  {
    title: "Post-Root Canal Care: What You Need to Know",
    excerpt: "Essential tips for a smooth recovery after your root canal treatment, from diet to pain management.",
    category: "Recovery",
  },
  {
    title: "Benefits of Modern Braces & Invisible Aligners",
    excerpt: "Discover how today's orthodontic solutions offer faster results with maximum comfort.",
    category: "Orthodontics",
  },
  {
    title: "How to Maintain Oral Hygiene Between Visits",
    excerpt: "Daily habits that make a real difference in your long-term dental health and smile.",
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
          <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">Dental Insights</h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Expert guidance to help you make informed decisions about your dental health.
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
