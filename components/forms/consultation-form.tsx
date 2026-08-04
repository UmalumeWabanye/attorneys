"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { attorneys } from "@/data/attorneys";
import { practiceAreas } from "@/data/practice-areas";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Toast } from "@/components/ui/toast";

const consultationSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name."),
  email: z.string().email("Please enter a valid email address."),
  phone: z.string().min(8, "Please enter a valid phone number."),
  legalMatter: z.string().min(3, "Please describe the legal matter."),
  practiceArea: z.string().min(1, "Please choose a practice area."),
  preferredAttorney: z.string().min(1, "Please choose a preferred attorney."),
  preferredDate: z.string().min(1, "Please choose a preferred date."),
  message: z.string().min(15, "Please provide a short message."),
  consent: z.boolean().refine((value) => value, {
    message: "You must consent before submitting.",
  }),
});

type ConsultationFormInput = z.infer<typeof consultationSchema>;

type ConsultationFormProps = {
  compact?: boolean;
};

export function ConsultationForm({ compact = false }: ConsultationFormProps) {
  const router = useRouter();
  const [toast, setToast] = useState<{ type: "success" | "error"; message: string } | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ConsultationFormInput>({
    resolver: zodResolver(consultationSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      legalMatter: "",
      practiceArea: "",
      preferredAttorney: "",
      preferredDate: "",
      message: "",
      consent: false,
    },
  });

  const practiceOptions = useMemo(
    () => [
      { value: "", label: "Select practice area" },
      ...practiceAreas.map((item) => ({ value: item.name, label: item.name })),
    ],
    [],
  );

  const attorneyOptions = useMemo(
    () => [
      { value: "", label: "Select attorney" },
      ...attorneys.map((item) => ({ value: item.name, label: item.name })),
    ],
    [],
  );

  const onSubmit = async () => {
    try {
      setToast({ type: "success", message: "Consultation request submitted successfully." });
      router.push("/contact/confirmation");
    } catch {
      setToast({ type: "error", message: "Unable to submit consultation request. Please try again." });
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <div className={compact ? "grid gap-4" : "grid gap-4 md:grid-cols-2"}>
          <Field label="Full Name" error={errors.fullName?.message}>
            <Input {...register("fullName")} placeholder="Enter your full name" aria-invalid={!!errors.fullName} />
          </Field>
          <Field label="Email" error={errors.email?.message}>
            <Input {...register("email")} type="email" placeholder="you@example.com" aria-invalid={!!errors.email} />
          </Field>
          <Field label="Phone" error={errors.phone?.message}>
            <Input {...register("phone")} placeholder="+27 xx xxx xxxx" aria-invalid={!!errors.phone} />
          </Field>
          <Field label="Legal Matter" error={errors.legalMatter?.message}>
            <Input {...register("legalMatter")} placeholder="e.g. Contract dispute" aria-invalid={!!errors.legalMatter} />
          </Field>
          <Field label="Practice Area" error={errors.practiceArea?.message}>
            <Select {...register("practiceArea")} options={practiceOptions} aria-invalid={!!errors.practiceArea} />
          </Field>
          <Field label="Preferred Attorney" error={errors.preferredAttorney?.message}>
            <Select {...register("preferredAttorney")} options={attorneyOptions} aria-invalid={!!errors.preferredAttorney} />
          </Field>
          <Field label="Preferred Date" error={errors.preferredDate?.message}>
            <Input {...register("preferredDate")} type="date" aria-invalid={!!errors.preferredDate} />
          </Field>
        </div>
        <Field label="Message" error={errors.message?.message}>
          <Textarea
            {...register("message")}
            placeholder="Briefly describe your legal needs"
            aria-invalid={!!errors.message}
          />
        </Field>
        <label className="flex items-start gap-3 text-sm text-(--text-muted)">
          <input
            {...register("consent")}
            type="checkbox"
            className="mt-1 h-4 w-4 rounded border-(--border)"
            aria-invalid={!!errors.consent}
          />
          I consent to WA Opperman Attorneys processing my information to schedule a legal consultation.
        </label>
        {errors.consent?.message ? <p className="text-xs text-red-600">{errors.consent.message}</p> : null}
        <Button type="submit" className="w-full md:w-auto" disabled={isSubmitting}>
          {isSubmitting ? "Submitting..." : "Request Consultation"}
        </Button>
      </form>
      {toast ? <Toast type={toast.type} message={toast.message} /> : null}
    </>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="space-y-2 text-sm text-(--text-strong)">
      <span>{label}</span>
      {children}
      {error ? <span className="block text-xs text-red-600">{error}</span> : null}
    </label>
  );
}
