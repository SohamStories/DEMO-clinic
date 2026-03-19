import { Button } from "@/components/ui/button";
import { Phone, Calendar } from "lucide-react";

interface MobileConversionBarProps {
  onBookAppointment: () => void;
}

const MobileConversionBar = ({ onBookAppointment }: MobileConversionBarProps) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-background/95 backdrop-blur-lg border-t border-border p-3 flex gap-3">
      <Button variant="outline" className="flex-1" size="lg" asChild>
        <a href="tel:+1555000000"><Phone className="mr-2 h-4 w-4" /> Call Now</a>
      </Button>
      <Button variant="hero" className="flex-1" size="lg" onClick={onBookAppointment}>
        <Calendar className="mr-2 h-4 w-4" /> Book Online
      </Button>
    </div>
  );
};

export default MobileConversionBar;
