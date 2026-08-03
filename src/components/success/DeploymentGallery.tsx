import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { ImageIcon } from "lucide-react";
import { Reveal } from "@/components/solutions/Reveal";

export type GalleryCategory =
  | "houses"
  | "sensors"
  | "gateways"
  | "scale"
  | "panels"
  | "team"
  | "commissioning";

export type GalleryItem = {
  id: string;
  category: GalleryCategory;
  /** Drop the real deployment photo URL here — the tile renders it automatically. */
  src?: string;
  alt?: string;
  /** Optional span for a mosaic feel. */
  wide?: boolean;
};

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  "houses",
  "sensors",
  "gateways",
  "scale",
  "panels",
  "team",
  "commissioning",
];

/**
 * Placeholder set — replace `src` on any item (or add new items)
 * with real deployment photography without touching the layout.
 */
export const DEPLOYMENT_GALLERY: GalleryItem[] = [
  { id: "house-1", category: "houses", wide: true },
  { id: "sensor-1", category: "sensors" },
  { id: "gateway-1", category: "gateways" },
  { id: "scale-1", category: "scale" },
  { id: "panel-1", category: "panels" },
  { id: "team-1", category: "team", wide: true },
  { id: "house-2", category: "houses" },
  { id: "sensor-2", category: "sensors" },
  { id: "commissioning-1", category: "commissioning" },
  { id: "gateway-2", category: "gateways" },
  { id: "panel-2", category: "panels" },
];

export function DeploymentGallery({ items }: { items: GalleryItem[] }) {
  const { t } = useTranslation();
  const [active, setActive] = useState<GalleryCategory | "all">("all");

  const visible = useMemo(
    () => (active === "all" ? items : items.filter((i) => i.category === active)),
    [items, active],
  );

  return (
    <div>
      <Reveal className="mt-12 flex flex-wrap justify-center gap-2">
        {(["all", ...GALLERY_CATEGORIES] as const).map((cat) => {
          const isActive = active === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                isActive
                  ? "border-brand bg-brand text-primary-foreground shadow-sm"
                  : "border-border bg-card text-foreground/70 hover:border-brand/40 hover:text-brand"
              }`}
            >
              {cat === "all"
                ? t("successStories.gallery.all")
                : t(`successStories.gallery.categories.${cat}`)}
            </button>
          );
        })}
      </Reveal>

      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {visible.map((item, i) => (
          <Reveal
            key={item.id}
            delay={(i % 8) * 60}
            className={item.wide ? "col-span-2" : ""}
          >
            <figure className="group relative h-full overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-brand/40 hover:shadow-elevated">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-brand-soft/60">
                {item.src ? (
                  <img
                    src={item.src}
                    alt={item.alt ?? ""}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-center">
                    <ImageIcon className="h-6 w-6 text-brand/50" />
                    <span className="px-3 text-[11px] font-medium text-muted-foreground">
                      {t("successStories.gallery.placeholder")}
                    </span>
                  </div>
                )}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-deep/70 via-brand-deep/0 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
              </div>
              <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 p-4 text-xs font-semibold text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                {t(`successStories.gallery.categories.${item.category}`)}
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
