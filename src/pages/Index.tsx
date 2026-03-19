import { useState, lazy, Suspense } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AppointmentModal from "@/components/AppointmentModal";
import MobileConversionBar from "@/components/MobileConversionBar";
import WhatsAppButton from "@/components/WhatsAppButton";

const Services = lazy(() => import("@/components/Services"));
const DoctorSection = lazy(() => import("@/components/DoctorSection"));
const Testimonials = lazy(() => import("@/components/Testimonials"));
const BeforeAfterGallery = lazy(() => import("@/components/BeforeAfterGallery"));
const BlogSection = lazy(() => import("@/components/BlogSection"));
const IntakeForm = lazy(() => import("@/components/IntakeForm"));
const LocalSEO = lazy(() => import("@/components/LocalSEO"));
const Footer = lazy(() => import("@/components/Footer"));

const dentalSchema = {
  "@context": "https://schema.org",
  "@type": "DentalClinic",
  name: "SmileCraft Dental",
  image: "https://smilecraft.com/og-image.jpg",
  address: {
    "@type": "PostalAddress",
    streetAddress: "123 Dental Plaza, Suite 200",
    addressLocality: "Modern City",
    addressRegion: "ST",
    postalCode: "12345",
  },
  geo: { "@type": "GeoCoordinates", latitude: 40.7128, longitude: -74.006 },
  telephone: "+1555000000",
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "18:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "09:00", closes: "14:00" },
  ],
};

const LazySection = ({ children }: { children: React.ReactNode }) => (
  <Suspense fallback={<div className="py-24" />}>{children}</Suspense>
);

const Index = () => {
  const [appointmentOpen, setAppointmentOpen] = useState(false);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(dentalSchema) }}
      />
      <Navbar onBookAppointment={() => setAppointmentOpen(true)} />
      <main>
        <Hero onBookAppointment={() => setAppointmentOpen(true)} />
        <LazySection><Services /></LazySection>
        <LazySection><DoctorSection /></LazySection>
        <LazySection><Testimonials /></LazySection>
        <LazySection><BeforeAfterGallery /></LazySection>
        <LazySection><BlogSection /></LazySection>
        <LazySection><IntakeForm /></LazySection>
        <LazySection><LocalSEO /></LazySection>
      </main>
      <LazySection><Footer /></LazySection>

      <AppointmentModal open={appointmentOpen} onOpenChange={setAppointmentOpen} />
      <MobileConversionBar onBookAppointment={() => setAppointmentOpen(true)} />
      <WhatsAppButton />
    </>
  );
};

export default Index;
