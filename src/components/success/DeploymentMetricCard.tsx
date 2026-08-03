import type { LucideIcon } from "lucide-react";

export function DeploymentMetricCard({
  icon: Icon,
  value,
  label,
  note,
  name,
  tone = "light",
}: {
  icon?: LucideIcon;
  value: string;
  label: string;
  note?: string;
  name?: string;
  tone?: "light" | "dark" | "highlight";
}) {
  const dark = tone === "dark";
  const highlight = tone === "highlight";

  return (
    <div
      className={`group relative h-full overflow-hidden rounded-3xl border p-7 backdrop-blur transition-all duration-500 hover:-translate-y-1 hover:shadow-elevated ${
        highlight
          ? "border-highlight/40 bg-highlight/15 text-white"
          : dark
            ? "border-white/15 bg-white/10 text-white"
            : "border-border bg-card text-foreground"
      }`}
    >
      <div className="flex items-center gap-3">
        {Icon ? (
          <span
            className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${
              highlight
                ? "bg-highlight text-brand-deep"
                : dark
                  ? "bg-white/15 text-highlight"
                  : "bg-brand-soft text-brand"
            }`}
          >
            <Icon className="h-5 w-5" />
          </span>
        ) : null}
        {name ? (
          <span
            className={`text-sm font-semibold uppercase tracking-[0.18em] ${
              dark || highlight ? "text-white/80" : "text-brand"
            }`}
          >
            {name}
          </span>
        ) : null}
      </div>

      <div className="mt-6 flex items-end gap-2">
        <span className="text-5xl font-bold leading-none tracking-tight">
          {value}
        </span>
      </div>
      <p
        className={`mt-3 text-sm font-semibold ${
          dark || highlight ? "text-white/85" : "text-foreground/80"
        }`}
      >
        {label}
      </p>
      {note ? (
        <p
          className={`mt-1 text-xs ${
            dark || highlight ? "text-white/60" : "text-muted-foreground"
          }`}
        >
          {note}
        </p>
      ) : null}
    </div>
  );
}
