import { Button } from "@/components/ui/button";
import { Phone, Calendar } from "lucide-react";
import { clinic } from "@/data/clinic";

interface MobileConversionBarProps {
  onBookAppointment: () => void;
}

const MobileConversionBar = ({ onBookAppointment }: MobileConversionBarProps) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-background/95 backdrop-blur-lg border-t border-border p-3 flex gap-3">
      <Button variant="outline" className="flex-1" size="lg" asChild>
        <a href={clinic.phoneHref}><Phone className="mr-2 h-4 w-4" /> Call Clinic</a>
      </Button>
      <Button variant="hero" className="flex-1" size="lg" onClick={onBookAppointment}>
        <Calendar className="mr-2 h-4 w-4" /> Book Visit
      </Button>
    </div>
  );
};

export default MobileConversionBar;
