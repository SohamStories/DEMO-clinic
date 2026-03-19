import { useState, lazy, Suspense } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AppointmentModal from "@/components/AppointmentModal";
import MobileConversionBar from "@/components/MobileConversionBar";
import WhatsAppButton from "@/components/WhatsAppButton";
import { clinic } from "@/data/clinic";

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
  name: clinic.name,
  image: clinic.ogImage,
  address: {
    "@type": "PostalAddress",
    streetAddress: clinic.address.street,
    addressLocality: clinic.address.locality,
    addressRegion: clinic.address.region,
    postalCode: clinic.address.postalCode,
    addressCountry: clinic.address.country,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: clinic.geo.latitude,
    longitude: clinic.geo.longitude,
  },
  telephone: clinic.phone,
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "20:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "10:00",
      closes: "13:00",
    },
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
