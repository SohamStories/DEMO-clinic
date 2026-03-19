import { motion } from "framer-motion";
import { Users, Clock, Cpu } from "lucide-react";
import doctorImage from "@/assets/doctor-portrait.png";

const stats = [
  { icon: Users, value: "5000+", label: "Happy Patients" },
  { icon: Clock, value: "10+", label: "Years Experience" },
  { icon: Cpu, value: "Latest", label: "Modern Equipment" },
];

const DoctorSection = () => {
  return (
    <section id="doctor" className="py-24 bg-accent">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <div className="relative">
              <div className="w-72 h-72 md:w-80 md:h-80 rounded-2xl overflow-hidden bg-primary/5 shadow-xl">
                <img
                  src={doctorImage}
                  alt="Dr. James Mitchell, Lead Dentist at SmileCraft Dental"
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-primary text-primary-foreground px-4 py-2 rounded-xl text-sm font-semibold shadow-lg">
                Lead Dentist
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-2">Dr. James Mitchell</h2>
            <p className="text-primary font-medium mb-6">DDS, FAGD — Cosmetic & Restorative Dentistry</p>
            <p className="text-muted-foreground mb-8 max-w-md">
              With over a decade of experience in advanced dental procedures, Dr. Mitchell combines 
              cutting-edge technology with a patient-first philosophy. His approach emphasizes comfort, 
              precision, and lasting results.
            </p>

            <div className="grid grid-cols-3 gap-4">
              {stats.map(({ icon: Icon, value, label }) => (
                <div key={label} className="text-center p-4 bg-background rounded-xl shadow-sm">
                  <Icon className="h-5 w-5 text-primary mx-auto mb-2" />
                  <div className="text-2xl font-bold text-secondary">{value}</div>
                  <div className="text-xs text-muted-foreground">{label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default DoctorSection;
