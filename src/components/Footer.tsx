import { Facebook, Instagram, Twitter } from "lucide-react";
import { clinic } from "@/data/clinic";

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
              Trusted dental care for Bengaluru families with a focus on comfort, clarity, and long-term oral health.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-secondary-foreground/50">Quick Links</h4>
            <ul className="space-y-2 text-sm text-secondary-foreground/70">
              <li><a href="#services" className="hover:text-primary transition-colors">Treatments</a></li>
              <li><a href="#doctor" className="hover:text-primary transition-colors">About Doctor</a></li>
              <li><a href="#testimonials" className="hover:text-primary transition-colors">Testimonials</a></li>
              <li><a href="#blog" className="hover:text-primary transition-colors">Oral Health Tips</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-secondary-foreground/50">Contact</h4>
            <ul className="space-y-2 text-sm text-secondary-foreground/70">
              <li>{clinic.address.street}</li>
              <li>{clinic.address.locality}, {clinic.address.region} {clinic.address.postalCode}</li>
              <li>{clinic.phone}</li>
              <li>{clinic.email}</li>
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
          Copyright {new Date().getFullYear()} {clinic.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
