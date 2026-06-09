"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, AlertCircle, Send, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { events } from "@/lib/analytics";

const schema = z.object({
  fullName: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  company: z.string().optional(),
  enquiryType: z.string().min(1, "Please select an enquiry type"),
  message: z.string().min(20, "Please provide more detail (at least 20 characters)"),
});

type FormData = z.infer<typeof schema>;

const enquiryTypes = [
  "Consultation",
  "Training Enquiry",
  "Audit & Assessment",
  "ISO Implementation",
  "Environmental Management",
  "Resource Solutions",
  "General Enquiry",
];

interface FieldProps {
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}

function Field({ label, error, required, children }: FieldProps) {
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-semibold text-charcoal-700">
        {label}{required && <span className="text-red-500 ml-1">*</span>}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="text-xs text-red-600 flex items-center gap-1"
          >
            <AlertCircle size={12} /> {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

const inputClass = (error?: string) =>
  cn(
    "w-full px-4 py-3 rounded-lg border text-charcoal-800 text-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-navy-500 focus:border-transparent placeholder:text-charcoal-300",
    error ? "border-red-300 bg-red-50" : "border-gray-200 bg-white hover:border-navy-300"
  );

export function ContactForm({ defaultEnquiry = "" }: { defaultEnquiry?: string }) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { enquiryType: defaultEnquiry },
  });

  async function onSubmit(data: FormData) {
    setStatus("loading");
    setErrorMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Submission failed");
      events.contactFormSubmit();
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
      setErrorMessage("Something went wrong. Please try again or contact us directly.");
    }
  }

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center py-16 text-center"
      >
        <div className="w-16 h-16 rounded-full bg-teal-100 flex items-center justify-center mb-5">
          <CheckCircle2 size={32} className="text-teal-600" />
        </div>
        <h3 className="text-2xl font-bold text-charcoal-800 mb-3">Message Sent!</h3>
        <p className="text-charcoal-500 max-w-sm mb-6">
          Thank you for reaching out. One of our consultants will be in touch within 1 business day.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="text-sm font-semibold text-teal-600 hover:underline"
        >
          Send another message
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Full Name" error={errors.fullName?.message} required>
          <input
            {...register("fullName")}
            type="text"
            placeholder="Your full name"
            className={inputClass(errors.fullName?.message)}
          />
        </Field>
        <Field label="Email Address" error={errors.email?.message} required>
          <input
            {...register("email")}
            type="email"
            placeholder="your@email.com"
            className={inputClass(errors.email?.message)}
          />
        </Field>
        <Field label="Phone Number" error={errors.phone?.message} required>
          <input
            {...register("phone")}
            type="tel"
            placeholder="+27 XX XXX XXXX"
            className={inputClass(errors.phone?.message)}
          />
        </Field>
        <Field label="Company">
          <input
            {...register("company")}
            type="text"
            placeholder="Your company name"
            className={inputClass()}
          />
        </Field>
      </div>

      <Field label="Enquiry Type" error={errors.enquiryType?.message} required>
        <select {...register("enquiryType")} className={inputClass(errors.enquiryType?.message)}>
          <option value="">Select enquiry type...</option>
          {enquiryTypes.map((type) => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
      </Field>

      <Field label="Message" error={errors.message?.message} required>
        <textarea
          {...register("message")}
          rows={5}
          placeholder="Tell us about your requirements..."
          className={inputClass(errors.message?.message)}
        />
      </Field>

      {status === "error" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center gap-2 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg p-3"
        >
          <AlertCircle size={16} />
          {errorMessage}
        </motion.div>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full flex items-center justify-center gap-2 bg-navy-600 hover:bg-navy-700 disabled:opacity-60 text-white font-bold py-4 rounded-xl text-base transition-all duration-200 hover:shadow-lg"
      >
        {status === "loading" ? (
          <><Loader2 size={18} className="animate-spin" /> Sending...</>
        ) : (
          <><Send size={18} /> Send Message</>
        )}
      </button>

      <p className="text-xs text-center text-charcoal-400">
        By submitting this form you agree to our{" "}
        <a href="/privacy" className="underline hover:text-navy-600">Privacy Policy</a>.
        We never share your information.
      </p>
    </form>
  );
}
