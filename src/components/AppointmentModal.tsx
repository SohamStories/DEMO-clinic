import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";
import { clinic } from "@/data/clinic";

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

const timeSlots = ["9:00 AM", "10:30 AM", "12:00 PM", "1:30 PM", "3:00 PM", "4:30 PM", "6:00 PM", "7:00 PM"];

const AppointmentModal = ({ open, onOpenChange }: AppointmentModalProps) => {
  const [date, setDate] = useState<Date>();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
    reset,
  } = useForm<AppointmentForm>({
    resolver: zodResolver(appointmentSchema),
  });

  const selectedService = watch("service");
  const selectedTime = watch("time");

  const onSubmit = (data: AppointmentForm) => {
    console.log("Appointment submitted:", data);
    toast({
      title: "Appointment request received",
      description: `${clinic.name} has reserved your ${data.service} visit request for ${format(data.date, "PPP")} at ${data.time}.`,
    });
    reset();
    setDate(undefined);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-secondary">Book Your Visit</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-4">
          <div>
            <Label htmlFor="fullName">Full Name</Label>
            <Input id="fullName" placeholder="Enter your full name" {...register("fullName")} className="mt-1" />
            {errors.fullName && <p className="text-xs text-destructive mt-1">{errors.fullName.message}</p>}
          </div>

          <div>
            <Label htmlFor="phone">Phone Number</Label>
            <Input id="phone" placeholder="+91 98765 43210" {...register("phone")} className="mt-1" />
            {errors.phone && <p className="text-xs text-destructive mt-1">{errors.phone.message}</p>}
          </div>

          <div>
            <Label>Service Category</Label>
            <Select onValueChange={(v) => setValue("service", v)} value={selectedService}>
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Select a treatment" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Dental Check-up and Cleaning">Dental Check-up and Cleaning</SelectItem>
                <SelectItem value="Braces / Aligners">Braces / Aligners</SelectItem>
                <SelectItem value="Root Canal">Root Canal</SelectItem>
                <SelectItem value="Smile Whitening">Smile Whitening</SelectItem>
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
                  {date ? format(date, "PPP") : "Choose a date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={(d) => {
                    setDate(d);
                    if (d) setValue("date", d);
                  }}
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
                <SelectValue placeholder="Choose a time slot" />
              </SelectTrigger>
              <SelectContent>
                {timeSlots.map((t) => (
                  <SelectItem key={t} value={t}>
                    {t}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.time && <p className="text-xs text-destructive mt-1">{errors.time.message}</p>}
          </div>

          <Button type="submit" variant="hero" className="w-full" size="lg">
            Confirm Booking Request
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AppointmentModal;
