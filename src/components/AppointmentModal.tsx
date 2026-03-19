import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, X } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";

const appointmentSchema = z.object({
  fullName: z.string().trim().min(2, "Name is required").max(100),
  phone: z.string().trim().min(7, "Valid phone number required").max(20),
  service: z.string().min(1, "Please select a service"),
  date: z.date({ required_error: "Please select a date" }),
  time: z.string().min(1, "Please select a time"),
});

type AppointmentForm = z.infer<typeof appointmentSchema>;

interface AppointmentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const timeSlots = ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"];

const AppointmentModal = ({ open, onOpenChange }: AppointmentModalProps) => {
  const [date, setDate] = useState<Date>();

  const { register, handleSubmit, setValue, watch, formState: { errors }, reset } = useForm<AppointmentForm>({
    resolver: zodResolver(appointmentSchema),
  });

  const selectedService = watch("service");
  const selectedTime = watch("time");

  const onSubmit = (data: AppointmentForm) => {
    // Mock API submission
    console.log("Appointment submitted:", data);
    toast({
      title: "Appointment Secured! ✓",
      description: `We've reserved your ${data.service} appointment for ${format(data.date, "PPP")} at ${data.time}.`,
    });
    reset();
    setDate(undefined);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-secondary">Secure My Timeslot</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-4">
          <div>
            <Label htmlFor="fullName">Full Name</Label>
            <Input id="fullName" placeholder="John Doe" {...register("fullName")} className="mt-1" />
            {errors.fullName && <p className="text-xs text-destructive mt-1">{errors.fullName.message}</p>}
          </div>

          <div>
            <Label htmlFor="phone">Phone Number</Label>
            <Input id="phone" placeholder="+1 (555) 000-0000" {...register("phone")} className="mt-1" />
            {errors.phone && <p className="text-xs text-destructive mt-1">{errors.phone.message}</p>}
          </div>

          <div>
            <Label>Service Category</Label>
            <Select onValueChange={(v) => setValue("service", v)} value={selectedService}>
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Select a service" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="General Checkup">General Checkup</SelectItem>
                <SelectItem value="Braces / Aligners">Braces / Aligners</SelectItem>
                <SelectItem value="Root Canal">Root Canal</SelectItem>
                <SelectItem value="Teeth Whitening">Teeth Whitening</SelectItem>
                <SelectItem value="Dental Implants">Dental Implants</SelectItem>
              </SelectContent>
            </Select>
            {errors.service && <p className="text-xs text-destructive mt-1">{errors.service.message}</p>}
          </div>

          <div>
            <Label>Preferred Date</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className={cn("w-full mt-1 justify-start text-left font-normal", !date && "text-muted-foreground")}>
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, "PPP") : "Pick a date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={(d) => { setDate(d); if (d) setValue("date", d); }}
                  disabled={(d) => d < new Date()}
                  initialFocus
                  className="pointer-events-auto"
                />
              </PopoverContent>
            </Popover>
            {errors.date && <p className="text-xs text-destructive mt-1">{errors.date.message}</p>}
          </div>

          <div>
            <Label>Preferred Time</Label>
            <Select onValueChange={(v) => setValue("time", v)} value={selectedTime}>
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Select a time" />
              </SelectTrigger>
              <SelectContent>
                {timeSlots.map((t) => (
                  <SelectItem key={t} value={t}>{t}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.time && <p className="text-xs text-destructive mt-1">{errors.time.message}</p>}
          </div>

          <Button type="submit" variant="hero" className="w-full" size="lg">
            Secure My Timeslot
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AppointmentModal;
