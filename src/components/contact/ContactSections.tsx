<<<<<<< HEAD
import React, { useState } from "react";
=======
import { useState, useId, FormEvent } from "react";
>>>>>>> personal/main
import { useTranslation } from "react-i18next";
import {
  ArrowRight,
  Building2,
  MapPin,
  Phone,
  Mail,
  Globe,
  Clock,
  Linkedin,
<<<<<<< HEAD
=======
  Facebook,
>>>>>>> personal/main
  Send,
  CheckCircle2,
  PlayCircle,
  Wrench,
  Rocket,
  LifeBuoy,
<<<<<<< HEAD
  Facebook,
  AlertCircle,
=======
  Loader2,
  LucideIcon,
>>>>>>> personal/main
} from "lucide-react";
import { Link } from "@tanstack/react-router";
import { DemoModal } from "@/components/home/DemoModal";
import { Reveal, SectionHeading } from "@/components/solutions/Reveal";
<<<<<<< HEAD
import { handleFormSubmission } from "@/utils/formHandler";
=======
import { submitHelpdeskTicket } from "@/utils/helpdesk";
>>>>>>> personal/main

/* ---------------------------------- Hero --------------------------------- */

export function ContactHero() {
  const { t } = useTranslation();
  const [demoOpen, setDemoOpen] = useState(false);

  return (
    <section className="relative overflow-hidden bg-brand-deep pb-28 pt-32 text-white">
      <div
        aria-hidden
        className="absolute inset-0 opacity-70"
        style={{ backgroundImage: "var(--gradient-glow)" }}
      />
      <div
        aria-hidden
        className="absolute -left-24 -top-20 h-72 w-72 rounded-full bg-brand-teal/40 blur-3xl"
      />
      <Reveal className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-highlight backdrop-blur">
          <Mail className="h-3.5 w-3.5" />
          {t("contact.hero.badge")}
        </span>
        <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
          {t("contact.hero.title")}
        </h1>
        <p className="mt-5 text-base leading-8 text-white/70 sm:text-lg">
          {t("contact.hero.subtitle")}
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <button
            type="button"
            onClick={() => setDemoOpen(true)}
            className="inline-flex items-center gap-2 rounded-full bg-highlight px-6 py-3 text-sm font-semibold text-brand-deep shadow-elevated transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            {t("contact.hero.primary")}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" />
          </button>
          <a
            href="mailto:info@smartpoultary.ai"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-white/20"
          >
            {t("contact.hero.secondary")}
          </a>
        </div>
      </Reveal>
      <DemoModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} />
    </section>
  );
}

/* ------------------------------ Info + Form ------------------------------- */

interface InfoRowProps {
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
}

function InfoRow({ icon: Icon, label, value, href }: InfoRowProps) {
  return (
    <div className="flex items-start gap-4 rounded-2xl border border-border bg-card px-5 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-sm">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand">
        <Icon className="h-5 w-5" />
      </span>
      <div className="min-w-0">
        <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          {label}
        </div>
        {href ? (
          <a
            href={href}
            className="mt-1 block truncate text-sm font-medium text-foreground transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            {value}
          </a>
        ) : (
          <div className="mt-1 text-sm font-medium text-foreground">{value}</div>
        )}
      </div>
    </div>
  );
}

const HOUSE_RANGES = ["1–10", "10–20", "20–50", "50–100", "100+"];
const FARM_TYPE_KEYS = ["broilers", "layers", "parentStock", "hatchery"] as const;
const PRIORITY_KEYS = ["0", "1", "2", "3"] as const; // 0: Low, 1: Medium, 2: High, 3: Urgent

const fieldClass =
  "mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-brand focus:ring-2 focus:ring-brand/20 disabled:cursor-not-allowed disabled:opacity-60";

interface FieldProps {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}

function Field({ label, name, type = "text", required, placeholder }: FieldProps) {
  const id = useId();
  return (
    <div className="block">
      <label htmlFor={id} className="block text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
        {label} {required && <span className="text-destructive">*</span>}
      </label>
      <input
        id={id}
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className={fieldClass}
      />
    </div>
  );
}

export function ContactMain() {
  const { t } = useTranslation();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
<<<<<<< HEAD
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    const payload = {
      fullName: (formData.get("fullName") as string) || "",
      company: (formData.get("company") as string) || "",
      jobTitle: (formData.get("jobTitle") as string) || "",
      email: (formData.get("email") as string) || "",
      phone: (formData.get("phone") as string) || "",
      country: (formData.get("country") as string) || "",
      farmName: (formData.get("farmName") as string) || "",
      farmType: (formData.get("farmType") as string) || "",
      houses: (formData.get("houses") as string) || "",
      message: (formData.get("message") as string) || "",
      isDemoRequest: formData.get("demo") === "on",
    };

    try {
      await handleFormSubmission({ data: payload });
      setSubmitted(true);
    } catch (error: unknown) {
      const err = error as Error;
      console.error("Failed to send message:", err);
      setErrorMessage(
        err.message || "حدث خطأ أثناء الإرسال، يرجى المحاولة مرة أخرى."
      );
=======
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const farmTypeId = useId();
  const housesId = useId();
  const priorityId = useId();
  const messageId = useId();
  const demoCheckboxId = useId();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage(null);

    const formData = new FormData(e.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    try {
      await submitHelpdeskTicket({
        data: {
          fullName: payload.fullName as string,
          company: payload.company as string,
          jobTitle: payload.jobTitle as string,
          email: payload.email as string,
          phone: payload.phone as string,
          country: payload.country as string,
          farmName: payload.farmName as string,
          farmType: payload.farmType as string,
          houses: payload.houses as string,
          priority: (payload.priority as string) || "1",
          message: payload.message as string,
          demo: payload.demo === "on",
        },
      });

      setSubmitted(true);
    } catch (error: any) {
      console.error("Submission failed:", error);
      setErrorMessage(error?.message || "حدث خطأ غير متوقع أثناء إرسال البيانات");
>>>>>>> personal/main
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact-form" className="relative bg-background py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-5">
          {/* Company information */}
          <Reveal className="lg:col-span-2">
            <div className="h-full rounded-[2rem] border border-border bg-muted/40 p-8">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-brand">
                {t("contact.info.eyebrow")}
              </span>
              <h2 className="mt-4 text-2xl font-bold tracking-tight text-foreground">
                {t("contact.info.title")}
              </h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                {t("contact.info.subtitle")}
              </p>

              <div className="mt-8 space-y-3">
                <InfoRow
                  icon={Building2}
                  label={t("contact.info.company")}
                  value={t("contact.info.companyValue")}
                />
                <InfoRow
                  icon={Rocket}
                  label={t("contact.info.division")}
                  value={t("contact.info.divisionValue")}
                />
                <InfoRow
                  icon={MapPin}
                  label={t("contact.info.office")}
                  value={t("contact.info.officeValue")}
                />
                <InfoRow
                  icon={Phone}
                  label={t("contact.info.phone")}
                  value={t("contact.info.phoneValue")}
                  href="tel:+966110000000"
                />
                <InfoRow
                  icon={Mail}
                  label={t("contact.info.sales")}
                  value={t("contact.info.salesValue")}
                  href="mailto:info@smartpoultary.ai"
                />
                <InfoRow
                  icon={LifeBuoy}
                  label={t("contact.info.support")}
                  value={t("contact.info.supportValue")}
                  href="mailto:info@smartpoultary.ai"
                />
                <InfoRow
                  icon={Globe}
                  label={t("contact.info.website")}
                  value={t("contact.info.websiteValue")}
                  href="https://smartpoultry.ai"
                />
                <InfoRow
                  icon={Clock}
                  label={t("contact.info.hours")}
                  value={t("contact.info.hoursValue")}
                />
              </div>

              <div className="mt-8 border-t border-border pt-6">
                <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  {t("contact.info.social")}
                </div>
                <div className="mt-4 flex items-center gap-3">
                  <a
                    href="https://www.linkedin.com/company/smartpoultryai"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="grid h-10 w-10 place-items-center rounded-xl bg-brand/10 text-brand transition-colors hover:bg-brand hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                  >
                    <Linkedin className="h-4.5 w-4.5" />
                  </a>
                  <a
                    href="https://www.facebook.com/profile.php?id=61592420902783"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="grid h-10 w-10 place-items-center rounded-xl bg-brand/10 text-brand transition-colors hover:bg-brand hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                  >
                    <Facebook className="h-4.5 w-4.5" />
                  </a>
                  <a
                    href="https://x.com/SmartPoultryAi"
                    target="_blank"
<<<<<<< HEAD
                    rel="noreferrer"
                    aria-label="X (formerly Twitter)"
                    className="grid h-10 w-10 place-items-center rounded-xl bg-brand/10 text-brand transition-colors hover:bg-brand hover:text-primary-foreground"
=======
                    rel="noopener noreferrer"
                    aria-label="X (Twitter)"
                    className="grid h-10 w-10 place-items-center rounded-xl bg-brand/10 text-brand transition-colors hover:bg-brand hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
>>>>>>> personal/main
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-4 w-4"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M18.244 2H21.5l-7.19 8.21L22.5 22h-6.59l-5.16-6.75L4.84 22H1.58l7.69-8.78L1.5 2h6.75l4.66 6.17L18.244 2Zm-1.16 18h1.81L7.01 3.9H5.06L17.084 20Z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={120} className="lg:col-span-3">
            <div className="relative h-full overflow-hidden rounded-[2rem] bg-brand-deep p-8 text-white shadow-elevated lg:p-10">
              <div
                aria-hidden
                className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-highlight/20 blur-3xl"
              />
              <div className="relative">
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-highlight">
                  {t("contact.form.eyebrow")}
                </span>
                <h2 className="mt-4 text-2xl font-bold tracking-tight">
                  {t("contact.form.title")}
                </h2>
                <p className="mt-3 text-sm leading-7 text-white/70">
                  {t("contact.form.subtitle")}
                </p>

                {submitted ? (
                  <div className="mt-10 rounded-[1.5rem] border border-white/15 bg-white/10 p-8 text-center backdrop-blur">
                    <CheckCircle2 className="mx-auto h-12 w-12 text-highlight" />
                    <h3 className="mt-5 text-lg font-semibold">
                      {t("contact.form.successTitle")}
                    </h3>
                    <p className="mt-2 text-sm text-white/70">
                      {t("contact.form.successBody")}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20 active:scale-95"
                    >
                      {t("contact.form.successReset")}
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="mt-8 rounded-[1.5rem] border border-white/10 bg-white/95 p-6 text-foreground backdrop-blur sm:p-8"
                  >
                    {errorMessage && (
<<<<<<< HEAD
                      <div className="mb-5 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                        <AlertCircle className="h-5 w-5 shrink-0 text-red-500" />
                        <span>{errorMessage}</span>
=======
                      <div className="mb-6 rounded-2xl border border-destructive/20 bg-destructive/10 p-4 text-sm text-destructive">
                        {errorMessage}
>>>>>>> personal/main
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <Field
                        label={t("contact.form.fullName")}
                        name="fullName"
                        required
                      />
                      <Field
                        label={t("contact.form.company")}
                        name="company"
                        required
                      />
                      <Field
                        label={t("contact.form.jobTitle")}
                        name="jobTitle"
                      />
                      <Field
                        label={t("contact.form.email")}
                        name="email"
                        type="email"
                        required
                      />
                      <Field
                        label={t("contact.form.phone")}
                        name="phone"
                        type="tel"
                      />
                      <Field
                        label={t("contact.form.country")}
                        name="country"
                      />
                      <Field
                        label={t("contact.form.farmName")}
                        name="farmName"
                      />

                      <div className="block">
                        <label htmlFor={farmTypeId} className="block text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                          {t("contact.form.farmType")}
<<<<<<< HEAD
                        </span>
                        <select
                          name="farmType"
                          className={fieldClass}
                          defaultValue=""
                        >
=======
                        </label>
                        <select id={farmTypeId} name="farmType" className={fieldClass} defaultValue="">
>>>>>>> personal/main
                          <option value="" disabled>
                            {t("contact.form.farmTypePlaceholder")}
                          </option>
                          {FARM_TYPE_KEYS.map((k) => (
                            <option key={k} value={k}>
                              {t(`contact.form.farmTypes.${k}`)}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="block">
                        <label htmlFor={housesId} className="block text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                          {t("contact.form.houses")}
<<<<<<< HEAD
                        </span>
                        <select
                          name="houses"
                          className={fieldClass}
                          defaultValue=""
                        >
=======
                        </label>
                        <select id={housesId} name="houses" className={fieldClass} defaultValue="">
>>>>>>> personal/main
                          <option value="" disabled>
                            {t("contact.form.housesPlaceholder")}
                          </option>
                          {HOUSE_RANGES.map((r) => (
                            <option key={r} value={r}>
                              {r}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="block">
                        <label htmlFor={priorityId} className="block text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                          {t("contact.form.priority") || "Priority"}
                        </label>
                        <select id={priorityId} name="priority" className={fieldClass} defaultValue="1">
                          <option value="" disabled>
                            {t("contact.form.priorityPlaceholder") || "Select Priority"}
                          </option>
                          {PRIORITY_KEYS.map((p) => (
                            <option key={p} value={p}>
                              {t(`contact.form.priorities.${p}`) || p}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="block sm:col-span-2">
                        <label htmlFor={messageId} className="block text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                          {t("contact.form.message")}
                        </label>
                        <textarea
                          id={messageId}
                          name="message"
                          rows={4}
                          placeholder={t("contact.form.messagePlaceholder")}
                          className={fieldClass}
                        />
                      </div>
                    </div>

                    <div className="mt-6 flex items-center gap-3">
                      <input
                        id={demoCheckboxId}
                        type="checkbox"
                        name="demo"
                        className="h-4 w-4 rounded border-border text-brand accent-brand focus:ring-brand"
                      />
                      <label htmlFor={demoCheckboxId} className="cursor-pointer text-sm text-muted-foreground select-none">
                        {t("contact.form.demoCheckbox")}
                      </label>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
<<<<<<< HEAD
                      className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-sm transition-transform hover:scale-[1.02] disabled:opacity-70 cursor-pointer disabled:cursor-not-allowed"
=======
                      className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:scale-[1.01] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
>>>>>>> personal/main
                    >
                      {loading ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>{t("contact.form.submitting")}</span>
                        </>
                      ) : (
                        <>
                          <span>{t("contact.form.submit")}</span>
                          <Send className="h-4 w-4 rtl:-scale-x-100" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------- Why cards ------------------------------- */

const WHY_ICONS = [PlayCircle, Wrench, Rocket];

export function WhyContact() {
  const { t } = useTranslation();
  const items = (t("contact.why.items", { returnObjects: true }) || []) as Array<{
    t: string;
    d: string;
  }>;

  return (
    <section className="relative bg-muted/40 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t("contact.why.eyebrow")}
          title={t("contact.why.title")}
        />
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {Array.isArray(items) &&
            items.map((item, i) => {
              const Icon = WHY_ICONS[i % WHY_ICONS.length];
              return (
                <Reveal key={item.t || i} delay={i * 120}>
                  <div className="group h-full rounded-3xl border border-border bg-card p-8 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/30 hover:shadow-elevated">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-primary-foreground">
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-6 text-lg font-semibold text-foreground">
                      {item.t}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-muted-foreground">
                      {item.d}
                    </p>
                  </div>
                </Reveal>
              );
            })}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------- Map ---------------------------------- */

export function ContactMap() {
  const { t } = useTranslation();
  return (
    <section className="relative bg-background py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t("contact.map.eyebrow")}
          title={t("contact.map.title")}
          subtitle={t("contact.map.subtitle")}
        />
        <Reveal delay={120} className="mt-12">
          <div className="relative overflow-hidden rounded-[2rem] border border-border bg-muted/60 shadow-sm">
            <div
              aria-hidden
              className="absolute inset-0 opacity-[0.35]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, var(--color-border) 1px, transparent 1px), linear-gradient(to bottom, var(--color-border) 1px, transparent 1px)",
                backgroundSize: "44px 44px",
              }}
            />
            <div className="relative flex aspect-[16/7] flex-col items-center justify-center px-6 text-center">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand text-primary-foreground shadow-elevated">
                <MapPin className="h-7 w-7" />
              </span>
              <p className="mt-5 text-sm font-medium text-foreground">
                {t("contact.info.officeValue")}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {t("contact.map.placeholder")}
              </p>
              <a
                href="https://maps.google.com/?q=Riyadh,Saudi+Arabia"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-brand/40 hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                {t("contact.map.cta")}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------------- CTA ---------------------------------- */

export function ContactCTA() {
  const { t } = useTranslation();
  const [demoOpen, setDemoOpen] = useState(false);

  return (
    <section className="relative overflow-hidden bg-brand-deep py-24 text-white">
      <div
        aria-hidden
        className="absolute inset-0 opacity-60"
        style={{ backgroundImage: "var(--gradient-glow)" }}
      />
      <Reveal className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {t("contact.cta.title")}
        </h2>
        <p className="mt-5 text-base leading-8 text-white/70 sm:text-lg">
          {t("contact.cta.subtitle")}
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <button
            type="button"
            onClick={() => setDemoOpen(true)}
            className="inline-flex items-center gap-2 rounded-full bg-highlight px-6 py-3 text-sm font-semibold text-brand-deep shadow-elevated transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            {t("contact.cta.primary")}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" />
          </button>
      
        </div>
      </Reveal>
      <DemoModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} />
    </section>
  );
<<<<<<< HEAD
=======
}

/* ----------------------------- Default Page Export ---------------------------- */

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background">
      <ContactHero />
      <ContactMain />
      <WhyContact />
      <ContactMap />
      <ContactCTA />
    </main>
  );
>>>>>>> personal/main
}