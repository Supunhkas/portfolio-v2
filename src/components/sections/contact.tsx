"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Mail, MapPin, Send } from "lucide-react";
import { siteConfig } from "@/data/site";
import { contactSchema, type ContactFormValues } from "@/lib/validations/contact";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { SocialLinks } from "@/components/shared/social-links";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", message: "", company: "" },
  });

  async function onSubmit(values: ContactFormValues) {
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        toast.error(data.error ?? "Something went wrong. Please try again.");
        return;
      }

      toast.success("Message sent — I'll get back to you soon.");
      reset();
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  }

  return (
    <section id="contact" className="mx-auto max-w-5xl px-4 py-24 sm:px-6">
      <SectionHeading
        eyebrow="Contact"
        title="Let's build something together"
        description="Open to freelance work, full-time roles, and interesting technical problems. Reach out directly or send a message below."
      />

      <div className="mt-12 grid gap-10 md:grid-cols-[1fr_1.4fr]">
        <ScrollReveal className="space-y-6">
          <a
            href={`mailto:${siteConfig.email}`}
            className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground"
          >
            <Mail aria-hidden="true" className="h-4 w-4 text-primary" />
            {siteConfig.email}
          </a>
          <p className="flex items-center gap-3 text-sm text-muted-foreground">
            <MapPin aria-hidden="true" className="h-4 w-4 text-primary" />
            {siteConfig.location}
          </p>
          <SocialLinks />
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <div
              aria-hidden="true"
              className="absolute h-0 w-0 overflow-hidden opacity-0"
            >
              <label htmlFor="company">Company</label>
              <input id="company" type="text" tabIndex={-1} autoComplete="off" {...register("company")} />
            </div>

            <div>
              <label htmlFor="name" className="text-sm font-medium">
                Name
              </label>
              <Input id="name" className="mt-1.5" {...register("name")} />
              {errors.name ? <p className="mt-1 text-xs text-destructive">{errors.name.message}</p> : null}
            </div>

            <div>
              <label htmlFor="email" className="text-sm font-medium">
                Email
              </label>
              <Input id="email" type="email" className="mt-1.5" {...register("email")} />
              {errors.email ? <p className="mt-1 text-xs text-destructive">{errors.email.message}</p> : null}
            </div>

            <div>
              <label htmlFor="message" className="text-sm font-medium">
                Message
              </label>
              <Textarea id="message" rows={5} className="mt-1.5" {...register("message")} />
              {errors.message ? (
                <p className="mt-1 text-xs text-destructive">{errors.message.message}</p>
              ) : null}
            </div>

            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Sending…" : "Send Message"}
              <Send aria-hidden="true" className="h-4 w-4" />
            </Button>
          </form>
        </ScrollReveal>
      </div>
    </section>
  );
}
