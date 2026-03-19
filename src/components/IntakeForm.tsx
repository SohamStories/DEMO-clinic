import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";

const intakeSchema = z.object({
  fullName: z.string().trim().min(2, "Required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  phone: z.string().trim().min(7, "Required").max(20),
  dob: z.string().min(1, "Required"),
  allergies: z.string().max(500).optional(),
  previousSurgeries: z.string().max(500).optional(),
  currentMedications: z.string().max(500).optional(),
  insuranceProvider: z.string().trim().min(1, "Required").max(100),
  policyNumber: z.string().trim().min(1, "Required").max(50),
});

type IntakeFormData = z.infer<typeof intakeSchema>;

const IntakeForm = () => {
  const [step, setStep] = useState(1);
  const totalSteps = 3;

  const { register, handleSubmit, formState: { errors }, trigger } = useForm<IntakeFormData>({
    resolver: zodResolver(intakeSchema),
  });

  const nextStep = async () => {
    const fieldsToValidate: Record<number, (keyof IntakeFormData)[]> = {
      1: ["fullName", "email", "phone", "dob"],
      2: ["allergies", "previousSurgeries", "currentMedications"],
    };
    const valid = await trigger(fieldsToValidate[step]);
    if (valid) setStep((s) => Math.min(s + 1, totalSteps));
  };

  const onSubmit = (data: IntakeFormData) => {
    console.log("Intake form submitted:", data);
    toast({
      title: "Form submitted successfully",
      description: "We've received your details and will review them before your clinic visit.",
    });
  };

  const slideVariants = {
    enter: { opacity: 0, x: 20 },
    center: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 },
  };

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">Patient Registration Form</h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Fill in your details online for a faster check-in at the clinic.
          </p>
        </motion.div>

        <div className="max-w-xl mx-auto">
          <div className="p-8 bg-card rounded-2xl shadow-lg border border-border">
            <div className="flex gap-2 mb-8">
              {Array.from({ length: totalSteps }).map((_, i) => (
                <div
                  key={i}
                  className={`h-1 flex-1 rounded-full transition-colors ${step > i ? "bg-primary" : "bg-muted"}`}
                />
              ))}
            </div>

            <form onSubmit={handleSubmit(onSubmit)}>
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div key="step1" variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }}>
                    <h3 className="text-xl font-semibold text-secondary mb-6">Personal Details</h3>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="intake-name">Full Name</Label>
                        <Input id="intake-name" {...register("fullName")} className="mt-1" />
                        {errors.fullName && <p className="text-xs text-destructive mt-1">{errors.fullName.message}</p>}
                      </div>
                      <div>
                        <Label htmlFor="intake-email">Email</Label>
                        <Input id="intake-email" type="email" {...register("email")} className="mt-1" />
                        {errors.email && <p className="text-xs text-destructive mt-1">{errors.email.message}</p>}
                      </div>
                      <div>
                        <Label htmlFor="intake-phone">Mobile Number</Label>
                        <Input id="intake-phone" {...register("phone")} className="mt-1" />
                        {errors.phone && <p className="text-xs text-destructive mt-1">{errors.phone.message}</p>}
                      </div>
                      <div>
                        <Label htmlFor="intake-dob">Date of Birth</Label>
                        <Input id="intake-dob" type="date" {...register("dob")} className="mt-1" />
                        {errors.dob && <p className="text-xs text-destructive mt-1">{errors.dob.message}</p>}
                      </div>
                    </div>
                    <Button type="button" variant="hero" className="w-full mt-6" size="lg" onClick={nextStep}>
                      Continue
                    </Button>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div key="step2" variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }}>
                    <h3 className="text-xl font-semibold text-secondary mb-6">Medical History</h3>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="intake-allergies">Allergies</Label>
                        <Textarea id="intake-allergies" placeholder="List any known allergies..." {...register("allergies")} className="mt-1" />
                      </div>
                      <div>
                        <Label htmlFor="intake-surgeries">Previous Surgeries</Label>
                        <Textarea id="intake-surgeries" placeholder="List any previous surgeries..." {...register("previousSurgeries")} className="mt-1" />
                      </div>
                      <div>
                        <Label htmlFor="intake-meds">Current Medications</Label>
                        <Textarea id="intake-meds" placeholder="List current medications..." {...register("currentMedications")} className="mt-1" />
                      </div>
                    </div>
                    <div className="flex gap-3 mt-6">
                      <Button type="button" variant="outline" className="flex-1" size="lg" onClick={() => setStep(1)}>
                        Back
                      </Button>
                      <Button type="button" variant="hero" className="flex-1" size="lg" onClick={nextStep}>
                        Continue
                      </Button>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div key="step3" variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }}>
                    <h3 className="text-xl font-semibold text-secondary mb-6">Payment and Cover Details</h3>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="intake-insurance">Insurance Provider / Corporate Cover</Label>
                        <Input id="intake-insurance" placeholder="e.g. Star Health or employer plan" {...register("insuranceProvider")} className="mt-1" />
                        {errors.insuranceProvider && <p className="text-xs text-destructive mt-1">{errors.insuranceProvider.message}</p>}
                      </div>
                      <div>
                        <Label htmlFor="intake-policy">Policy or Member ID</Label>
                        <Input id="intake-policy" placeholder="Enter your policy or member ID" {...register("policyNumber")} className="mt-1" />
                        {errors.policyNumber && <p className="text-xs text-destructive mt-1">{errors.policyNumber.message}</p>}
                      </div>
                    </div>
                    <div className="flex gap-3 mt-6">
                      <Button type="button" variant="outline" className="flex-1" size="lg" onClick={() => setStep(2)}>
                        Back
                      </Button>
                      <Button type="submit" variant="hero" className="flex-1" size="lg">
                        Submit Registration
                      </Button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IntakeForm;
