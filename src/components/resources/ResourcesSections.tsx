import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Download, FileText, Play, Sparkles, TrendingDown } from "lucide-react";
import { DemoModal } from "@/components/home/DemoModal";
import { Reveal, SectionHeading } from "@/components/solutions/Reveal";
import { useLanguage } from "@/i18n/useLanguage";
import { resources, toYouTubeEmbed } from "./resources.config";
import successStoryCover from "@/assets/success-story-cover.png";
import successStoryCoverAr from "@/assets/success-story-cover-ar.png";
import solutionBriefCoverEn from "@/assets/solution-brief-cover-en.png";  
import solutionBriefCoverAr from "@/assets/solution-brief-cover-ar.png";

/* ---------------------------------- Hero --------------------------------- */

export function ResourcesHero() {
  const { t } = useTranslation();
  return (
    <section className="relative overflow-hidden bg-brand-deep pb-24 pt-32 text-white">
      <div aria-hidden className="absolute inset-0 opacity-70" style={{ backgroundImage: "var(--gradient-glow)" }} />
      <div aria-hidden className="absolute -top-24 end-[-6rem] h-72 w-72 rounded-full bg-highlight/20 blur-3xl" />
      <Reveal className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-highlight backdrop-blur">
          <Sparkles className="h-3.5 w-3.5" />
          {t("resources.hero.eyebrow")}
        </span>
        <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">{t("resources.hero.title")}</h1>
        <p className="mt-5 text-base leading-8 text-white/70 sm:text-lg">{t("resources.hero.subtitle")}</p>
      </Reveal>
    </section>
  );
}

/* ------------------------------ Featured video ---------------------------- */

export function FeaturedVideo() {
  const { t } = useTranslation();
  const embed = toYouTubeEmbed(resources.video);
  const tags = t("resources.video.tags", { returnObjects: true }) as string[];

  return (
    <section className="relative bg-brand-deep pb-24 text-white">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tone="dark"
          eyebrow={t("resources.video.eyebrow")}
          title={t("resources.video.title")}
          subtitle={t("resources.video.subtitle")}
        />
        <Reveal delay={120} className="mt-12">
          <div className="relative aspect-video overflow-hidden rounded-3xl border border-white/15 bg-white/5 shadow-elevated backdrop-blur">
            {embed ? (
              <iframe
                src={embed}
                title={t("resources.video.iframeTitle")}
                className="absolute inset-0 h-full w-full"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
                <div aria-hidden className="absolute inset-0 opacity-60" style={{ backgroundImage: "var(--gradient-glow)" }} />
                <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-highlight text-brand-deep shadow-elevated">
                  <Play className="h-8 w-8 translate-x-0.5 fill-current" />
                </span>
                <p className="relative text-lg font-semibold">{t("resources.video.placeholderTitle")}</p>
                <p className="relative max-w-md text-sm text-white/60">{t("resources.video.placeholderHint")}</p>
              </div>
            )}
          </div>
        </Reveal>
        {Array.isArray(tags) && (
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {tags.map((tag) => (
              <span key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/60">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

/* ---------------------------- Shared doc pieces --------------------------- */

function DocCover({ 
  label, 
  title, 
  lang, 
  imageSrc 
}: { 
  label: string; 
  title: string; 
  lang?: string; 
  imageSrc?: string; 
}) {
  return (
    <div className="relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-3xl bg-brand-deep p-6 text-white shadow-elevated ring-1 ring-border sm:p-7 flex flex-col justify-between">
      {/* خلفية التدرج والإضاءة */}
      <div aria-hidden className="absolute inset-0 opacity-80" style={{ backgroundImage: "var(--gradient-glow)" }} />
      <div aria-hidden className="absolute -bottom-16 end-[-4rem] h-48 w-48 rounded-full bg-highlight/25 blur-3xl pointer-events-none" />

      {/* الجزء العلوي: التصنيف والعنوان فقط */}
      <div className="relative z-10">
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-highlight">
          {label}
        </span>
        <h3 className="mt-3 text-xl font-bold leading-snug sm:text-2xl">
          {title}
        </h3>
      </div>

      {/* منتصف الكارت: صورة الـ Thumbnail */}
      {imageSrc && (
        <div className="relative z-10 my-4 overflow-hidden rounded-xl border border-white/15 bg-black/20 shadow-md backdrop-blur-sm transition-transform hover:scale-[1.02]">
          <img 
            src={imageSrc} 
            alt={title} 
            className="w-full h-auto object-cover block"
          />
        </div>
      )}

      {/* الجزء السفلي: اسم الشركة والأيقونة/اللغة */}
      <div className="relative z-10 mt-auto flex items-center justify-between pt-2">
        <span className="text-sm font-semibold tracking-wide">Smart Poultry</span>
        {lang ? (
          <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold">{lang}</span>
        ) : (
          <FileText className="h-6 w-6 text-highlight" />
        )}
      </div>
    </div>
  );
}

function DocButton({ href, label, primary }: { href: string | null; label: string; primary?: boolean }) {
  const { t } = useTranslation();
  const base = "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-transform";
  const style = primary
    ? "bg-highlight text-brand-deep shadow-elevated hover:scale-[1.03]"
    : "border border-border bg-card text-foreground hover:border-brand hover:text-brand";
  if (!href) {
    return (
      <span className={`${base} ${style} cursor-not-allowed opacity-60`} title={t("resources.comingSoon")} aria-disabled="true">
        <Download className="h-4 w-4" />
        {label}
      </span>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" download className={`${base} ${style}`}>
      <Download className="h-4 w-4" />
      {label}
    </a>
  );
}

/* ------------------------------ Success story ----------------------------- */

export function SuccessStoryResource() {
  const { t } = useTranslation();
  const { current } = useLanguage(); // هذا المتغير يحتوي على اللغة الحالية ('ar' أو 'en')

  // نحدد الصورة بحسب اللغة الحالية
  const coverImage = current === "ar" ? successStoryCoverAr : successStoryCover;

  const metrics = [
    { v: "4", k: "pilot" },
    { v: "16", k: "commercial" },
    { v: "2", k: "farms" },
    { v: "5", k: "cycles" },
    { v: "10+", k: "months" },
  ];

  const buttons = [
    { href: resources.successStory.en, label: t("resources.story.readEn"), lang: "en" },
    { href: resources.successStory.ar, label: t("resources.story.readAr"), lang: "ar" },
  ].sort((a) => (a.lang === current ? -1 : 1));

  return (
    <section className="bg-background py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <Reveal>
          {/* نمرر المتغير coverImage هنا */}
          <DocCover 
            label={t("resources.story.docLabel")} 
            title={t("resources.story.title")} 
            imageSrc={coverImage} 
          />
        </Reveal>
        <Reveal delay={120}>
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-brand">{t("resources.story.eyebrow")}</span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{t("resources.story.title")}</h2>
          <p className="mt-5 text-base leading-8 text-muted-foreground">{t("resources.story.subtitle")}</p>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {metrics.map((m) => (
              <div key={m.k} className="rounded-2xl border border-border bg-card p-4 shadow-sm">
                <p className="text-2xl font-bold text-brand">{m.v}</p>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">{t(`resources.story.metrics.${m.k}`)}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-start gap-3 rounded-2xl border border-brand/20 bg-brand/5 p-4">
            <TrendingDown className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
            <div>
              <p className="text-sm font-semibold text-foreground">{t("resources.story.mortality")}</p>
              <p className="mt-1 text-xs text-muted-foreground">{t("resources.story.mortalityNote")}</p>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {buttons.map((b, i) => (
              <DocButton key={b.lang} href={b.href} label={b.label} primary={i === 0} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------ Solution brief ---------------------------- */

/* ------------------------------ Solution brief ---------------------------- */

export function SolutionBriefResource() {
  const { t } = useTranslation();

  const cards = [
    { 
      lang: "en", 
      edition: t("resources.brief.editionEn"), 
      cta: t("resources.brief.downloadEn"), 
      href: resources.solutionBrief.en, 
      tag: "EN",
      cover: solutionBriefCoverEn,
    },
    { 
      lang: "ar", 
      edition: t("resources.brief.editionAr"), 
      cta: t("resources.brief.downloadAr"), 
      href: resources.solutionBrief.ar, 
      tag: "AR",
      cover: solutionBriefCoverAr,
    },
  ];

  return (
    <section className="bg-muted/40 py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          eyebrow={t("resources.brief.eyebrow")} 
          title={t("resources.brief.title")} 
          subtitle={t("resources.brief.subtitle")} 
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {cards.map((c, i) => (
            <Reveal key={c.lang} delay={i * 120}>
              <article className="group flex h-full flex-col rounded-3xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-brand/40 hover:shadow-elevated">
                <div className="flex flex-col gap-4 sm:flex-row sm:gap-5">
                  {/* حاوية الـ Thumbnail المعدلة لتناسب الصورة بدون قص */}
                  <div className="relative flex h-28 w-40 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border/60 bg-muted/20 shadow-sm">
                    {c.cover ? (
                      <img 
                        src={c.cover} 
                        alt={c.edition} 
                        className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105" 
                      />
                    ) : (
                      <>
                        <div aria-hidden className="absolute inset-0 opacity-70" style={{ backgroundImage: "var(--gradient-glow)" }} />
                        <div className="relative flex h-full w-full flex-col justify-between p-3 text-white">
                          <FileText className="h-5 w-5 text-highlight" />
                          <span className="text-xs font-bold">{c.tag}</span>
                        </div>
                      </>
                    )}
                  </div>

                  {/* نصوص الكارت */}
                  <div dir={c.lang === "ar" ? "rtl" : "ltr"} className="min-w-0 flex-1">
                    <span className="inline-flex rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">
                      {c.edition}
                    </span>
                    <h3 className="mt-3 text-lg font-bold leading-snug text-foreground">
                      {t("resources.brief.cardTitle")}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {t("resources.brief.cardDesc")}
                    </p>
                  </div>
                </div>

                <div className="mt-6 border-t border-border pt-5">
                  <DocButton href={c.href} label={c.cta} primary={i === 0} />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------- CTA ---------------------------------- */

export function ResourcesCTA() {
  const { t } = useTranslation();
  const [demoOpen, setDemoOpen] = useState(false);
  return (
    <section className="bg-background py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-brand-deep px-6 py-16 text-center text-white shadow-elevated sm:px-12">
            <div aria-hidden className="absolute inset-0 opacity-70" style={{ backgroundImage: "var(--gradient-glow)" }} />
            <div className="relative mx-auto max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-highlight">{t("resources.cta.eyebrow")}</span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">{t("resources.cta.title")}</h2>
              <p className="mt-5 text-base leading-8 text-white/70">{t("resources.cta.subtitle")}</p>
              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <button
                  type="button"
                  onClick={() => setDemoOpen(true)}
                  className="inline-flex items-center gap-2 rounded-full bg-highlight px-6 py-3 text-sm font-semibold text-brand-deep shadow-elevated transition-transform hover:scale-[1.03]"
                >
                  {t("resources.cta.primary")}
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </button>
                <Link to="/contact" className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold backdrop-blur transition-colors hover:bg-white/20">
                  {t("resources.cta.secondary")}
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
      <DemoModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} />
    </section>
  );
}
