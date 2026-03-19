import { Facebook, Instagram, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="text-xl font-bold mb-4">
              Smile<span className="text-primary">Craft</span>
            </h3>
            <p className="text-sm text-secondary-foreground/70">
              Crafting confident smiles with precision, care, and advanced dental technology.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-secondary-foreground/50">Quick Links</h4>
            <ul className="space-y-2 text-sm text-secondary-foreground/70">
              <li><a href="#services" className="hover:text-primary transition-colors">Specialized Care</a></li>
              <li><a href="#doctor" className="hover:text-primary transition-colors">Our Doctor</a></li>
              <li><a href="#testimonials" className="hover:text-primary transition-colors">Testimonials</a></li>
              <li><a href="#blog" className="hover:text-primary transition-colors">Blog</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-secondary-foreground/50">Contact</h4>
            <ul className="space-y-2 text-sm text-secondary-foreground/70">
              <li>123 Dental Plaza, Suite 200</li>
              <li>Modern City, ST 12345</li>
              <li>+1 (555) 000-0000</li>
              <li>info@smilecraft.com</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-secondary-foreground/50">Follow Us</h4>
            <div className="flex gap-3">
              {[Facebook, Instagram, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="h-9 w-9 rounded-lg bg-secondary-foreground/10 flex items-center justify-center hover:bg-primary transition-colors">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/10 pt-8 text-center text-sm text-secondary-foreground/50">
          © {new Date().getFullYear()} SmileCraft Dental. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
