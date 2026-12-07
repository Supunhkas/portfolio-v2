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

      toast.success("Message sent. I will reply by email.");
      reset();
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  }

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:py-32">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <div>
          <SectionHeading
            method="POST"
            route="/contact"
            title="Start a project"
            description="Tell me what you are building or what needs fixing, and I will reply by email."
          />
          <ScrollReveal delay={0.05} className="mt-10 space-y-4">
            <a
              href={`mailto:${siteConfig.email}`}
              className="flex items-center gap-3 text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground"
            >
              <Mail aria-hidden="true" className="size-4" strokeWidth={1.5} />
              {siteConfig.email}
            </a>
            <p className="flex items-center gap-3 text-sm text-muted-foreground">
              <MapPin aria-hidden="true" className="size-4" strokeWidth={1.5} />
              {siteConfig.location}
            </p>
            <SocialLinks className="-ml-2" />
          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.1}>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-5 rounded-2xl border border-border bg-card p-6 sm:p-8"
            noValidate
          >
            <div aria-hidden="true" className="absolute h-0 w-0 overflow-hidden opacity-0">
              <label htmlFor="company">Company</label>
              <input id="company" type="text" tabIndex={-1} autoComplete="off" {...register("company")} />
            </div>

            <div>
              <label htmlFor="name" className="text-sm font-medium">
                Name
              </label>
              <Input
                id="name"
                autoComplete="name"
                aria-invalid={errors.name ? true : undefined}
                aria-describedby={errors.name ? "name-error" : undefined}
                className="mt-2 h-11"
                {...register("name")}
              />
              {errors.name ? (
                <p id="name-error" role="alert" className="mt-1.5 text-xs text-destructive">
                  {errors.name.message}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="email" className="text-sm font-medium">
                Email
              </label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                aria-invalid={errors.email ? true : undefined}
                aria-describedby={errors.email ? "email-error" : undefined}
                className="mt-2 h-11"
                {...register("email")}
              />
              {errors.email ? (
                <p id="email-error" role="alert" className="mt-1.5 text-xs text-destructive">
                  {errors.email.message}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="message" className="text-sm font-medium">
                Message
              </label>
              <Textarea
                id="message"
                rows={6}
                aria-invalid={errors.message ? true : undefined}
                aria-describedby={errors.message ? "message-error" : undefined}
                className="mt-2"
                {...register("message")}
              />
              {errors.message ? (
                <p id="message-error" role="alert" className="mt-1.5 text-xs text-destructive">
                  {errors.message.message}
                </p>
              ) : null}
            </div>

            <Button type="submit" size="lg" disabled={isSubmitting}>
              {isSubmitting ? "Sending" : "Send message"}
              <Send aria-hidden="true" strokeWidth={1.5} />
            </Button>
          </form>
        </ScrollReveal>
      </div>
    </section>
  );
}
