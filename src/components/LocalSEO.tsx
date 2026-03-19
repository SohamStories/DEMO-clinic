import { motion } from "framer-motion";
import { MapPin, Phone, Clock } from "lucide-react";
import { clinic } from "@/data/clinic";

const LocalSEO = () => {
  return (
    <section id="contact" className="py-24 bg-accent">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">Visit Our Bengaluru Clinic</h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Easy-to-reach dental care in Indiranagar with flexible appointments for families and working professionals.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="flex items-start gap-4">
              <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <MapPin className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-secondary">{clinic.name}</h3>
                <p className="text-sm text-muted-foreground">
                  {clinic.address.street}
                  <br />
                  {clinic.address.locality}, {clinic.address.region} {clinic.address.postalCode}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <Phone className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-secondary">Contact</h3>
                <p className="text-sm text-muted-foreground">
                  {clinic.phone}
                  <br />
                  {clinic.email}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <Clock className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-secondary">Business Hours</h3>
                <div className="text-sm text-muted-foreground space-y-1">
                  {clinic.hours.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden border border-border h-80"
          >
            <iframe
              src={clinic.mapEmbedSrc}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`${clinic.name} location on Google Maps`}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LocalSEO;
