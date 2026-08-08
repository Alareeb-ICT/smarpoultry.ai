import { useState } from "react";
import connectivityIllustration from "@/assets/connectivity-illustration.png";
import { useTranslation } from "react-i18next";
import { ChevronDown } from "lucide-react";

const LAYER_KEYS = ["edge", "network", "cloud", "apps"] as const;

export function Connectivity() {
  const { t } = useTranslation();
  const [showMore, setShowMore] = useState(false);

  return (
    <section id="connectivity" className="relative bg-background py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header - العنوان الرئيسي والفرعي */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            {t("connectivity.eyebrow")}
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {t("connectivity.title")}
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            {t("connectivity.subtitle")}
          </p>

          {/* زر Show More مباشرة بعد العنوان الفرعي */}
          <div className="mt-6 text-center">
            <button
              onClick={() => setShowMore(!showMore)}
              className="group inline-flex items-center gap-2 rounded-full border border-brand/30 bg-card px-6 py-2.5 text-sm font-semibold text-foreground shadow-sm transition-all hover:border-brand/60 hover:bg-brand/10 active:scale-95"
            >
              <span>
                {showMore
                  ? t("connectivity.showLess")
                  : t("connectivity.showMore")}
              </span>
              <ChevronDown
                className={`h-4 w-4 text-brand transition-transform duration-300 ${
                  showMore ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>
        </div>

        {/* Content Grid (الصورة والطبقات بالكامل مخفية وتظهر عند الضغط) */}
        <div
          className={`grid transition-[grid-template-rows,opacity] duration-500 ease-in-out ${
            showMore
              ? "grid-rows-[1fr] opacity-100 mt-14"
              : "grid-rows-[0fr] opacity-0 mt-0"
          }`}
        >
          <div className="overflow-hidden">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
              {/* Illustration Column */}
              <div className="relative">
                <div
                  aria-hidden
                  className="absolute inset-0 -m-4 rounded-[2rem] bg-brand/5"
                />
                <img
                  src={connectivityIllustration}
                  alt={t("connectivity.alt")}
                  width={1408}
                  height={912}
                  loading="lazy"
                  className="relative w-full rounded-2xl object-cover"
                />
              </div>

              {/* Steps List Column (كل الطبقات الأربع) */}
              <ol className="space-y-4">
                {LAYER_KEYS.map((key, i) => (
                  <li
                    key={key}
                    className="flex gap-5 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-brand/30"
                  >
                    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand text-sm font-bold text-highlight">
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <div>
                      <div className="text-sm font-semibold uppercase tracking-wider text-brand">
                        {t(`connectivity.layers.${key}.title`)}
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {t(`connectivity.layers.${key}.desc`)}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}