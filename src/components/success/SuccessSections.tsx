import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ArrowRight,
  ArrowDown,
  Building2,
  Globe2,
  Factory,
  BadgeCheck,
  Layers,
  FileText,
  Thermometer,
  Wind,
  Droplets,
  Scale,
  Wheat,
  Fuel,
  CloudSun,
  RadioTower,
  Cpu,
  Radio,
  Server,
  Cloud,
  BrainCircuit,
  BarChart3,
  Users,
  Crown,
  Gauge,
  Smartphone,
  Bell,
  MonitorSmartphone,
  Network,
  ShieldCheck,
  Sparkles,
  Rocket,
  MapPinned,
  ImageIcon,
  type LucideIcon,
} from "lucide-react";
import { DemoModal } from "@/components/home/DemoModal";
import { Reveal, SectionHeading } from "@/components/solutions/Reveal";
import { DeploymentMetricCard } from "./DeploymentMetricCard";
import { DeploymentGallery, DEPLOYMENT_GALLERY } from "./DeploymentGallery";

/* ── Section 1 — Hero ─────────────────────────────────────────── */

const COLLAGE = [
  { key: "a", className: "col-span-2 aspect-[16/9]" },
  { key: "b", className: "aspect-square" },
  { key: "c", className: "aspect-square" },
  { key: "d", className: "aspect-[4/3]" },
  { key: "e", className: "aspect-[4/3]" },
];

export function SuccessHero() {
  const { t } = useTranslation();
  const [demoOpen, setDemoOpen] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-brand-deep pb-24 pt-32 text-white"
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-70"
        style={{ backgroundImage: "var(--gradient-glow)" }}
      />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-highlight backdrop-blur">
            <BadgeCheck className="h-4 w-4" />
            {t("successStories.hero.badge")}
          </span>
          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            {t("successStories.hero.title")}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-white/70 sm:text-lg">
            {t("successStories.hero.subtitle")}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#deployment"
              className="inline-flex items-center gap-2 rounded-full bg-highlight px-6 py-3 text-sm font-semibold text-brand-deep shadow-elevated transition-transform hover:scale-[1.03]"
            >
              {t("successStories.hero.primary")}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </a>
            <button
              type="button"
              onClick={() => setDemoOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-white/20"
            >
              {t("successStories.hero.secondary")}
            </button>
          </div>
        </Reveal>

        <Reveal delay={140}>
          <div className="grid grid-cols-2 gap-4">
            {COLLAGE.map((tile, i) => (
              <div
                key={tile.key}
                style={{ animationDelay: `${i * 120}ms` }}
                className={`sp-fade-in group relative overflow-hidden rounded-3xl border border-white/15 bg-white/5 backdrop-blur transition-all duration-500 hover:-translate-y-1 hover:border-highlight/40 ${tile.className}`}
              >
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-center">
                  <ImageIcon className="h-5 w-5 text-highlight/70" />
                  <span className="px-3 text-[11px] font-medium text-white/60">
                    {t(`successStories.hero.collage.${tile.key}`)}
                  </span>
                </div>
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-deep/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
      <DemoModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} />
    </section>
  );
}

/* ── Section 2 — Customer Overview ────────────────────────────── */

const PROFILE: { key: string; icon: LucideIcon }[] = [
  { key: "customer", icon: Building2 },
  { key: "arabicName", icon: FileText },
  { key: "country", icon: Globe2 },
  { key: "industry", icon: Factory },
  { key: "status", icon: BadgeCheck },
  { key: "type", icon: Layers },
];

export function CustomerOverview() {
  const { t } = useTranslation();
  return (
    <section id="customer" className="bg-background py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t("successStories.customer.eyebrow")}
          title={t("successStories.customer.title")}
          subtitle={t("successStories.customer.subtitle")}
        />
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PROFILE.map((item, i) => {
            const Icon = item.icon;
            const isStatus = item.key === "status";
            return (
              <Reveal key={item.key} delay={i * 70}>
                <div
                  className={`h-full rounded-3xl border p-7 backdrop-blur transition-all duration-500 hover:-translate-y-1 hover:shadow-elevated ${
                    isStatus
                      ? "border-brand/35 bg-brand-soft/70"
                      : "border-border bg-card"
                  }`}
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-soft text-brand">
                    <Icon className="h-5 w-5" />
                  </span>
                  <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-brand">
                    {t(`successStories.customer.items.${item.key}.label`)}
                  </p>
                  <p className="mt-2 text-lg font-semibold leading-8 text-foreground">
                    {t(`successStories.customer.items.${item.key}.value`)}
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

/* ── Section 3 — Deployment Overview ──────────────────────────── */

export function DeploymentOverview() {
  const { t } = useTranslation();
  return (
    <section
      id="deployment"
      className="relative overflow-hidden bg-brand-deep py-24 text-white"
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-50"
        style={{ backgroundImage: "var(--gradient-glow)" }}
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tone="dark"
          eyebrow={t("successStories.deployment.eyebrow")}
          title={t("successStories.deployment.title")}
          subtitle={t("successStories.deployment.subtitle")}
        />

        <div className="mx-auto mt-16 grid max-w-5xl gap-6 lg:grid-cols-2">
          {(["caapp3", "caapp7"] as const).map((farm, i) => (
            <Reveal key={farm} delay={i * 100}>
              <DeploymentMetricCard
                tone="dark"
                icon={Building2}
                name={t(`successStories.deployment.farms.${farm}.name`)}
                value={t(`successStories.deployment.farms.${farm}.houses`)}
                label={t(`successStories.deployment.farms.${farm}.label`)}
                note={t(`successStories.deployment.farms.${farm}.note`)}
              />
            </Reveal>
          ))}
        </div>

        <Reveal delay={200} className="mt-8 flex justify-center">
          <ArrowDown className="h-6 w-6 text-highlight/70" />
        </Reveal>

        <Reveal delay={260} className="mx-auto mt-8 max-w-3xl">
          <DeploymentMetricCard
            tone="highlight"
            icon={Network}
            value={t("successStories.deployment.total.value")}
            label={t("successStories.deployment.total.label")}
            note={t("successStories.deployment.total.note")}
          />
        </Reveal>
      </div>
    </section>
  );
}

/* ── Section 4 — Infrastructure Deployed ──────────────────────── */

const HOUSE_ASSETS: { key: string; icon: LucideIcon }[] = [
  { key: "th", icon: Thermometer },
  { key: "co2", icon: Wind },
  { key: "water", icon: Droplets },
  { key: "weight", icon: Scale },
  { key: "silo", icon: Wheat },
];

const FARM_ASSETS: { key: string; icon: LucideIcon }[] = [
  { key: "tank", icon: Droplets },
  { key: "diesel", icon: Fuel },
  { key: "outdoor", icon: CloudSun },
  { key: "lorawan", icon: RadioTower },
];

function AssetCard({
  icon: Icon,
  qty,
  name,
  desc,
  accent,
}: {
  icon: LucideIcon;
  qty: string;
  name: string;
  desc: string;
  accent: boolean;
}) {
  return (
    <div
      className={`relative h-full rounded-3xl border p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-elevated ${
        accent
          ? "border-brand/30 bg-card hover:border-brand/60"
          : "border-border bg-background hover:border-brand/40"
      }`}
    >
      <div className="flex items-start gap-4">
        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-soft text-brand">
          <Icon className="h-5 w-5" />
        </span>
        <div>
          <div className="flex items-baseline gap-2">
            {qty ? (
              <span className="text-sm font-bold text-brand">{qty}</span>
            ) : null}
            <h4 className="text-sm font-semibold text-foreground">{name}</h4>
          </div>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">{desc}</p>
        </div>
      </div>
    </div>
  );
}

export function InfrastructureDeployed() {
  const { t } = useTranslation();
  return (
    <section id="infrastructure" className="bg-background py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t("successStories.infrastructure.eyebrow")}
          title={t("successStories.infrastructure.title")}
          subtitle={t("successStories.infrastructure.subtitle")}
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-[1.35fr_1fr]">
          <Reveal>
            <div className="relative h-full rounded-[2rem] border border-brand/25 bg-brand-soft/50 p-7 sm:p-9">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-xl font-bold text-foreground">
                  {t("successStories.infrastructure.houseTitle")}
                </h3>
                <span className="rounded-full border border-brand/30 bg-card px-3 py-1 text-[11px] font-semibold text-brand">
                  {t("successStories.infrastructure.houseNote")}
                </span>
              </div>
              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                {HOUSE_ASSETS.map((a, i) => (
                  <Reveal
                    key={a.key}
                    delay={i * 70}
                    className={i === HOUSE_ASSETS.length - 1 ? "sm:col-span-2" : ""}
                  >
                    <AssetCard
                      accent
                      icon={a.icon}
                      qty={t(`successStories.infrastructure.house.${a.key}.qty`)}
                      name={t(`successStories.infrastructure.house.${a.key}.name`)}
                      desc={t(`successStories.infrastructure.house.${a.key}.desc`)}
                    />
                  </Reveal>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative h-full rounded-[2rem] border border-border bg-card p-7 sm:p-9">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-xl font-bold text-foreground">
                  {t("successStories.infrastructure.farmTitle")}
                </h3>
                <span className="rounded-full border border-border bg-background px-3 py-1 text-[11px] font-semibold text-muted-foreground">
                  {t("successStories.infrastructure.farmNote")}
                </span>
              </div>
              <div className="relative mt-7 space-y-4 ps-6">
                <span
                  aria-hidden
                  className="absolute inset-y-2 start-[7px] w-px border-s border-dashed border-brand/35"
                />
                {FARM_ASSETS.map((a, i) => (
                  <Reveal key={a.key} delay={i * 70}>
                    <div className="relative">
                      <span
                        aria-hidden
                        className="absolute -start-6 top-8 h-2 w-2 rounded-full bg-brand"
                      />
                      <AssetCard
                        accent={false}
                        icon={a.icon}
                        qty={t(`successStories.infrastructure.farm.${a.key}.qty`)}
                        name={t(`successStories.infrastructure.farm.${a.key}.name`)}
                        desc={t(`successStories.infrastructure.farm.${a.key}.desc`)}
                      />
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ── Section 5 — Deployment Architecture ──────────────────────── */

const FLOW: { key: string; icon: LucideIcon }[] = [
  { key: "sensors", icon: Cpu },
  { key: "lorawan", icon: Radio },
  { key: "base", icon: Server },
  { key: "cloud", icon: Cloud },
  { key: "ai", icon: BrainCircuit },
  { key: "bi", icon: BarChart3 },
  { key: "managers", icon: Users },
  { key: "executives", icon: Crown },
];

export function DeploymentArchitecture() {
  const { t } = useTranslation();
  return (
    <section
      id="architecture"
      className="relative overflow-hidden bg-brand-deep py-24 text-white"
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-60"
        style={{ backgroundImage: "var(--gradient-glow)" }}
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tone="dark"
          eyebrow={t("successStories.architecture.eyebrow")}
          title={t("successStories.architecture.title")}
          subtitle={t("successStories.architecture.subtitle")}
        />

        <div className="relative mx-auto mt-16 max-w-4xl space-y-4">
          <span
            aria-hidden
            className="absolute inset-y-0 start-[27px] hidden w-px bg-gradient-to-b from-highlight/0 via-highlight/50 to-highlight/0 sm:block"
          />
          {FLOW.map((step, i) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.key} delay={i * 70}>
                <div className="relative flex items-start gap-5 rounded-3xl border border-white/12 bg-white/8 p-6 backdrop-blur transition-all duration-500 hover:-translate-y-1 hover:border-highlight/40 hover:bg-white/12">
                  <span className="relative inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/12 text-highlight shadow-[0_0_28px_-8px_var(--color-highlight)]">
                    <Icon className="h-6 w-6" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-3">
                      <span className="text-[11px] font-semibold tracking-[0.2em] text-white/40">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="text-base font-semibold text-white">
                        {t(`successStories.architecture.layers.${step.key}.name`)}
                      </h3>
                    </div>
                    <p className="mt-2 text-sm leading-7 text-white/65">
                      {t(`successStories.architecture.layers.${step.key}.desc`)}
                    </p>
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

/* ── Section 6 — Installation Gallery ─────────────────────────── */

export function InstallationGallery() {
  const { t } = useTranslation();
  return (
    <section id="gallery" className="bg-background py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t("successStories.gallery.eyebrow")}
          title={t("successStories.gallery.title")}
          subtitle={t("successStories.gallery.subtitle")}
        />
        <DeploymentGallery items={DEPLOYMENT_GALLERY} />
      </div>
    </section>
  );
}

/* ── Section 7 — What Was Connected ───────────────────────────── */

const CONNECTED: { key: string; icon: LucideIcon }[] = [
  { key: "climate", icon: Thermometer },
  { key: "co2", icon: Wind },
  { key: "water", icon: Droplets },
  { key: "feed", icon: Wheat },
  { key: "weight", icon: Scale },
  { key: "tanks", icon: Fuel },
  { key: "weather", icon: CloudSun },
  { key: "bi", icon: BarChart3 },
  { key: "mobile", icon: Smartphone },
  { key: "ai", icon: BrainCircuit },
];

export function WhatWasConnected() {
  const { t } = useTranslation();
  return (
    <section id="connected" className="bg-brand-soft/40 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t("successStories.connected.eyebrow")}
          title={t("successStories.connected.title")}
          subtitle={t("successStories.connected.subtitle")}
        />
        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {CONNECTED.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.key} delay={(i % 5) * 60}>
                <div className="group h-full rounded-3xl border border-border bg-card p-6 transition-all duration-500 hover:-translate-y-1 hover:border-brand/45 hover:shadow-elevated">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-soft text-brand transition-colors group-hover:bg-brand group-hover:text-primary-foreground">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-sm font-semibold text-foreground">
                    {t(`successStories.connected.items.${item.key}.name`)}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {t(`successStories.connected.items.${item.key}.desc`)}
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

/* ── Section 8 — Operational Benefits ─────────────────────────── */

const BENEFITS: { key: string; icon: LucideIcon }[] = [
  { key: "visibility", icon: Gauge },
  { key: "monitoring", icon: Thermometer },
  { key: "alerts", icon: Bell },
  { key: "remote", icon: MonitorSmartphone },
  { key: "sensors", icon: Cpu },
  { key: "dashboards", icon: BarChart3 },
  { key: "aiReady", icon: BrainCircuit },
  { key: "scalable", icon: Network },
];

export function OperationalBenefits() {
  const { t } = useTranslation();
  return (
    <section id="benefits" className="bg-background py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t("successStories.benefits.eyebrow")}
          title={t("successStories.benefits.title")}
          subtitle={t("successStories.benefits.subtitle")}
        />
        <div className="mt-16 grid gap-5 md:grid-cols-2">
          {BENEFITS.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.key} delay={(i % 2) * 90}>
                <div className="flex h-full items-start gap-5 rounded-3xl border border-border bg-card p-7 transition-all duration-500 hover:-translate-y-1 hover:border-brand/45 hover:shadow-elevated">
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-soft text-brand">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-foreground">
                      {t(`successStories.benefits.items.${item.key}.name`)}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-muted-foreground">
                      {t(`successStories.benefits.items.${item.key}.desc`)}
                    </p>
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

/* ── Section 9 — Why This Matters ─────────────────────────────── */

const WHY: { key: string; icon: LucideIcon }[] = [
  { key: "commercial", icon: Building2 },
  { key: "operating", icon: Factory },
  { key: "scalable", icon: Layers },
  { key: "enterprise", icon: ShieldCheck },
  { key: "ecosystem", icon: Sparkles },
  { key: "expansion", icon: Rocket },
];

export function WhyThisMatters() {
  const { t } = useTranslation();
  return (
    <section
      id="why"
      className="relative overflow-hidden bg-brand-deep py-24 text-white"
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-50"
        style={{ backgroundImage: "var(--gradient-glow)" }}
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tone="dark"
          eyebrow={t("successStories.why.eyebrow")}
          title={t("successStories.why.title")}
          subtitle={t("successStories.why.subtitle")}
        />
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.key} delay={i * 70}>
                <div className="h-full rounded-3xl border border-white/12 bg-white/8 p-7 backdrop-blur transition-all duration-500 hover:-translate-y-1 hover:border-highlight/40 hover:bg-white/12">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/12 text-highlight">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-base font-semibold text-white">
                    {t(`successStories.why.items.${item.key}.name`)}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-white/65">
                    {t(`successStories.why.items.${item.key}.desc`)}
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

/* ── Section 10 — Future Vision ───────────────────────────────── */

const TIMELINE: { key: string; icon: LucideIcon; status: "done" | "active" | "next" }[] = [
  { key: "pilot", icon: BadgeCheck, status: "done" },
  { key: "operational", icon: Gauge, status: "active" },
  { key: "additional", icon: Building2, status: "next" },
  { key: "regional", icon: MapPinned, status: "next" },
  { key: "network", icon: Network, status: "next" },
];

export function FutureVision() {
  const { t } = useTranslation();
  return (
    <section id="future" className="bg-brand-soft/40 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t("successStories.future.eyebrow")}
          title={t("successStories.future.title")}
          subtitle={t("successStories.future.subtitle")}
        />

        <div className="relative mt-16 grid gap-6 lg:grid-cols-5">
          <span
            aria-hidden
            className="absolute inset-x-0 top-[34px] hidden h-px bg-gradient-to-r from-brand/0 via-brand/40 to-brand/0 lg:block"
          />
          {TIMELINE.map((step, i) => {
            const Icon = step.icon;
            const done = step.status === "done";
            const active = step.status === "active";
            return (
              <Reveal key={step.key} delay={i * 90} className="relative">
                <div className="flex flex-col items-center text-center">
                  <span
                    className={`relative z-10 inline-flex h-[68px] w-[68px] items-center justify-center rounded-full border-4 border-background transition-transform duration-500 hover:scale-105 ${
                      active
                        ? "bg-brand text-primary-foreground shadow-elevated"
                        : done
                          ? "bg-highlight text-brand-deep"
                          : "bg-card text-brand ring-1 ring-border"
                    }`}
                  >
                    <Icon className="h-6 w-6" />
                  </span>
                  <span
                    className={`mt-4 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] ${
                      active
                        ? "bg-brand/10 text-brand"
                        : done
                          ? "bg-highlight/20 text-brand-deep"
                          : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {t(`successStories.future.status.${step.status}`)}
                  </span>
                  <h3 className="mt-3 text-sm font-semibold text-foreground">
                    {t(`successStories.future.steps.${step.key}.name`)}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {t(`successStories.future.steps.${step.key}.desc`)}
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

/* ── Section 11 — Final CTA ───────────────────────────────────── */

export function SuccessCTA() {
  const { t } = useTranslation();
  const [demoOpen, setDemoOpen] = useState(false);
  return (
    <section
      id="success-cta"
      className="relative overflow-hidden bg-brand-deep py-24 text-white"
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-60"
        style={{ backgroundImage: "var(--gradient-glow)" }}
      />
      <Reveal className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {t("successStories.cta.title")}
        </h2>
        <p className="mt-5 text-base leading-8 text-white/70 sm:text-lg">
          {t("successStories.cta.subtitle")}
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <button
            type="button"
            onClick={() => setDemoOpen(true)}
            className="inline-flex items-center gap-2 rounded-full bg-highlight px-6 py-3 text-sm font-semibold text-brand-deep shadow-elevated transition-transform hover:scale-[1.03]"
          >
            {t("successStories.cta.primary")}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" />
          </button>
          <button
            type="button"
            onClick={() => setDemoOpen(true)}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-white/20"
          >
            {t("successStories.cta.secondary")}
          </button>
        </div>
      </Reveal>
      <DemoModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} />
    </section>
  );
}
