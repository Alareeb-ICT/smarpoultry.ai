import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Sparkles,
  ShieldCheck,
  Cloud,
  LayoutDashboard,
  Smartphone,
  BellRing,
  RefreshCw,
  Lock,
  Code2,
  LifeBuoy,
  BarChart3,
  Wrench,
} from "lucide-react";
import { DemoModal } from "@/components/home/DemoModal";
import { Reveal, SectionHeading } from "@/components/solutions/Reveal";

/* ---------------------------------- Hero --------------------------------- */

export function PricingHero() {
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
        className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-highlight/20 blur-3xl"
      />
      <Reveal className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-highlight backdrop-blur">
          <Sparkles className="h-3.5 w-3.5" />
          {t("pricing.hero.badge")}
        </span>
        <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
          {t("pricing.hero.title")}
        </h1>
        <p className="mt-5 text-base leading-8 text-white/70 sm:text-lg">
          {t("pricing.hero.subtitle")}
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <button
            type="button"
            onClick={() => setDemoOpen(true)}
            className="inline-flex items-center gap-2 rounded-full bg-highlight px-6 py-3 text-sm font-semibold text-brand-deep shadow-elevated transition-transform hover:scale-[1.03]"
          >
            {t("pricing.hero.primary")}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" />
          </button>
          <button
            type="button"
            onClick={() => setDemoOpen(true)}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-white/20"
          >
            {t("pricing.hero.secondary")}
          </button>
        </div>
      </Reveal>
      <DemoModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} />
    </section>
  );
}

/* --------------------------------- Plans --------------------------------- */

const PLAN_KEYS = ["starter", "growth", "scale"] as const;

export function PricingPlans() {
  const { t } = useTranslation();
  const [demoOpen, setDemoOpen] = useState(false);
  const features = t("pricing.plans.features", {
    returnObjects: true,
  }) as string[];

  return (
    <section id="plans" className="relative bg-background py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t("pricing.plans.eyebrow")}
          title={t("pricing.plans.title")}
          subtitle={t("pricing.plans.subtitle")}
        />

        <div className="mt-16 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
          {PLAN_KEYS.map((key, i) => {
            const featured = key === "growth";
            const tag = t(`pricing.plans.items.${key}.tag`);
            return (
              <Reveal key={key} delay={i * 120} className="h-full">
                <div
                  className={`group relative flex h-full flex-col rounded-[1.75rem] p-8 transition-all duration-300 ${
                    featured
                      ? "bg-brand-deep text-white shadow-elevated lg:-translate-y-4 lg:scale-[1.02]"
                      : "border border-border bg-card shadow-sm hover:-translate-y-1.5 hover:shadow-elevated"
                  }`}
                >
                  {featured ? (
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 rounded-[1.75rem] opacity-70"
                      style={{ backgroundImage: "var(--gradient-glow)" }}
                    />
                  ) : null}

                  <div className="relative">
                    {tag ? (
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] ${
                          featured
                            ? "bg-highlight text-brand-deep"
                            : "bg-brand/10 text-brand"
                        }`}
                      >
                        {tag}
                      </span>
                    ) : (
                      <span className="inline-flex h-[26px]" />
                    )}

                    <h3
                      className={`mt-5 text-xl font-bold ${featured ? "text-white" : "text-foreground"}`}
                    >
                      {t(`pricing.plans.items.${key}.name`)}
                    </h3>
                    <p
                      className={`mt-2 text-sm leading-6 ${featured ? "text-white/70" : "text-muted-foreground"}`}
                    >
                      {t(`pricing.plans.items.${key}.desc`)}
                    </p>

                    <div className="mt-7 flex items-end gap-2">
                      <span
                        className={`text-sm font-semibold ${featured ? "text-highlight" : "text-brand"}`}
                      >
                        {t("pricing.plans.currency")}
                      </span>
                      <span
                        className={`text-4xl font-bold tracking-tight ${featured ? "text-white" : "text-foreground"}`}
                      >
                        {t(`pricing.plans.items.${key}.price`)}
                      </span>
                    </div>
                    <div
                      className={`mt-1 text-xs font-medium uppercase tracking-[0.18em] ${
                        featured ? "text-white/60" : "text-muted-foreground"
                      }`}
                    >
                      {t("pricing.plans.perHouse")}
                    </div>

                    <div
                      className={`mt-6 rounded-2xl px-4 py-3 text-sm font-medium ${
                        featured
                          ? "bg-white/10 text-white/85"
                          : "bg-muted text-foreground/80"
                      }`}
                    >
                      {t(`pricing.plans.items.${key}.houses`)}
                    </div>
                  </div>

                  <div
                    className={`relative mt-7 border-t pt-6 ${featured ? "border-white/15" : "border-border"}`}
                  >
                    <div
                      className={`text-xs font-semibold uppercase tracking-[0.18em] ${
                        featured ? "text-white/60" : "text-muted-foreground"
                      }`}
                    >
                      {t("pricing.plans.featuresTitle")}
                    </div>
                    <ul className="mt-4 space-y-3">
                      {features.map((f) => (
                        <li key={f} className="flex items-start gap-2.5">
                          <span
                            className={`mt-0.5 grid h-4.5 w-4.5 shrink-0 place-items-center rounded-full ${
                              featured
                                ? "bg-highlight text-brand-deep"
                                : "bg-brand/10 text-brand"
                            }`}
                          >
                            <Check className="h-3 w-3" strokeWidth={3} />
                          </span>
                          <span
                            className={`text-sm ${featured ? "text-white/80" : "text-muted-foreground"}`}
                          >
                            {f}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="relative mt-8 pt-2">
                    <button
                      type="button"
                      onClick={() => setDemoOpen(true)}
                      className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-transform hover:scale-[1.02] ${
                        featured
                          ? "bg-highlight text-brand-deep shadow-elevated"
                          : "bg-brand text-primary-foreground shadow-sm"
                      }`}
                    >
                      {t("pricing.plans.cta")}
                      <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                    </button>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
      <DemoModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} />
    </section>
  );
}

/* --------------------------- Infrastructure card -------------------------- */

export function InfrastructurePricing() {
  const { t } = useTranslation();
  const [demoOpen, setDemoOpen] = useState(false);
  const factors = t("pricing.infra.factors", {
    returnObjects: true,
  }) as string[];

  return (
    <section className="relative bg-muted/40 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-brand-deep p-8 text-white shadow-elevated lg:p-14">
            <div
              aria-hidden
              className="absolute -bottom-28 -left-16 h-72 w-72 rounded-full bg-brand-teal/40 blur-3xl"
            />
            <div
              aria-hidden
              className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-highlight/20 blur-3xl"
            />
            <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-5">
              <div className="lg:col-span-3">
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-highlight">
                  {t("pricing.infra.eyebrow")}
                </span>
                <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                  {t("pricing.infra.title")}
                </h2>
                <p className="mt-5 text-base leading-8 text-white/70">
                  {t("pricing.infra.desc")}
                </p>

                <div className="mt-8">
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
                    {t("pricing.infra.factorsTitle")}
                  </div>
                  <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {factors.map((f) => (
                      <li
                        key={f}
                        className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/80 backdrop-blur"
                      >
                        <Wrench className="h-4 w-4 shrink-0 text-highlight" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-2">
                <div className="rounded-[1.75rem] border border-white/15 bg-white/10 p-8 backdrop-blur">
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
                    {t("pricing.infra.estimateLabel")}
                  </div>
                  <div className="mt-4 text-4xl font-bold tracking-tight text-highlight">
                    {t("pricing.infra.estimateValue")}
                  </div>
                  <div className="mt-1 text-sm text-white/70">
                    {t("pricing.infra.estimateUnit")}
                  </div>
                  <button
                    type="button"
                    onClick={() => setDemoOpen(true)}
                    className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-highlight px-6 py-3 text-sm font-semibold text-brand-deep shadow-elevated transition-transform hover:scale-[1.02]"
                  >
                    {t("pricing.infra.cta")}
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                  </button>
                  <p className="mt-5 text-xs leading-6 text-white/60">
                    {t("pricing.infra.note")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
      <DemoModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} />
    </section>
  );
}

/* -------------------------------- Included -------------------------------- */

const INCLUDED_ICONS = [
  Sparkles,
  Cloud,
  LayoutDashboard,
  BarChart3,
  RefreshCw,
  Lock,
  Code2,
  LifeBuoy,
  Smartphone,
];

export function IncludedChecklist() {
  const { t } = useTranslation();
  const items = t("pricing.included.items", { returnObjects: true }) as {
    t: string;
    d: string;
  }[];

  return (
    <section className="relative bg-background py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t("pricing.included.eyebrow")}
          title={t("pricing.included.title")}
          subtitle={t("pricing.included.subtitle")}
        />
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => {
            const Icon = INCLUDED_ICONS[i % INCLUDED_ICONS.length];
            return (
              <Reveal key={item.t} delay={i * 60}>
                <div className="group h-full rounded-3xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-elevated">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-primary-foreground">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="text-base font-semibold text-foreground">
                      {item.t}
                    </h3>
                  </div>
                  <p className="mt-4 text-sm leading-6 text-muted-foreground">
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

/* ----------------------------------- FAQ ---------------------------------- */

export function PricingFAQ() {
  const { t } = useTranslation();
  const items = t("pricing.faq.items", { returnObjects: true }) as {
    q: string;
    a: string;
  }[];
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative bg-muted/40 py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={t("pricing.faq.eyebrow")}
          title={t("pricing.faq.title")}
        />
        <div className="mt-12 space-y-4">
          {items.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={item.q} delay={i * 70}>
                <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-colors hover:border-brand/30">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-start"
                  >
                    <span className="text-sm font-semibold text-foreground sm:text-base">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-brand transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-6 text-sm leading-7 text-muted-foreground">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------- CTA ---------------------------------- */

export function PricingCTA() {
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
        <ShieldCheck className="mx-auto h-10 w-10 text-highlight" />
        <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
          {t("pricing.cta.title")}
        </h2>
        <p className="mt-5 text-base leading-8 text-white/70 sm:text-lg">
          {t("pricing.cta.subtitle")}
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <button
            type="button"
            onClick={() => setDemoOpen(true)}
            className="inline-flex items-center gap-2 rounded-full bg-highlight px-6 py-3 text-sm font-semibold text-brand-deep shadow-elevated transition-transform hover:scale-[1.03]"
          >
            {t("pricing.cta.primary")}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" />
          </button>
          <a
            href="mailto:sales@alareeb.com"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-white/20"
          >
            <BellRing className="h-4 w-4" />
            {t("pricing.cta.secondary")}
          </a>
        </div>
      </Reveal>
      <DemoModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} />
    </section>
  );
}
