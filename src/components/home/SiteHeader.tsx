import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "@tanstack/react-router"; // 1️⃣ استيراد Link للتنقل
import { Menu, X } from "lucide-react";
import logo from "../../assets/logo.png.png";
import { useLanguage } from "@/i18n/useLanguage";

// 1️⃣ استيراد مكون النافذة المنبثقة
import { DemoModal } from "./DemoModal";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const { t } = useTranslation();
  const { current, setLanguage } = useLanguage();

  // 2️⃣ إضافة حالة التحكم في فتح/إغلاق الـ Modal
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // 2️⃣ تعديل المسارات: إضافة صفحة الموارد والتحميلات (/resources)
  const nav = [
    { label: t("header.home"), to: "/", hash: "top" },
    { label: t("header.solutions"), to: "/solutions" },
    { label: t("header.resources"), to: "/resources" },
    { label: t("header.successStories"), to: "/success-stories" },
<<<<<<< HEAD
    //{ label: t("header.pricing"), to: "/pricing" },
=======
    { label: t("header.pricing"), to: "/pricing" },
>>>>>>> personal/main
    { label: t("header.contact"), to: "/contact" },
  ];

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-background/90 backdrop-blur-md border-b border-border shadow-sm"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link to="/" hash="top" className="flex items-center">
            <img
              src={logo}
              alt="Smart Poultry"
              className="h-12 w-auto transition-all duration-300"
            />
          </Link>

          {/* Navigation */}
          <nav className="hidden items-center gap-8 md:flex">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                hash={item.hash}
                activeOptions={{ exact: item.to === "/" }}
                activeProps={{
                  className: scrolled
                    ? "text-brand font-semibold"
                    : "text-white font-semibold",
                }}
                className={`text-sm font-medium transition-colors ${
                  scrolled
                    ? "text-foreground/70 hover:text-brand"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Side */}
          <div className="flex items-center gap-3">
            <div
              className={`hidden text-sm font-medium sm:inline-flex items-center gap-1 transition-colors ${
                scrolled ? "text-foreground/70" : "text-white/80"
              }`}
            >
              <button
                type="button"
                onClick={() => setLanguage("en")}
                className={`transition-colors ${
                  current === "en"
                    ? scrolled
                      ? "text-brand"
                      : "text-white"
                    : "hover:text-brand"
                }`}
                aria-pressed={current === "en"}
              >
                EN
              </button>
              <span aria-hidden>|</span>
              <button
                type="button"
                onClick={() => setLanguage("ar")}
                className={`transition-colors ${
                  current === "ar"
                    ? scrolled
                      ? "text-brand"
                      : "text-white"
                    : "hover:text-brand"
                }`}
                aria-pressed={current === "ar"}
              >
                العربية
              </button>
            </div>

            {/* 3️⃣ تحويل الرابط إلى زر يفتح النافذة المنبثقة */}
            <button
              type="button"
              onClick={() => setIsDemoOpen(true)}
              className="hidden items-center gap-1.5 rounded-full bg-highlight px-4 py-2 text-sm font-semibold text-brand-deep shadow-sm transition-transform hover:scale-[1.03] sm:inline-flex"
            >
              {t("header.demo")}

              <svg
                viewBox="0 0 20 20"
                className="h-4 w-4 rtl:rotate-180"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path
                  d="M5 10h10M11 6l4 4-4 4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setIsMenuOpen((v) => !v)}
              aria-label="Menu"
              aria-expanded={isMenuOpen}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors md:hidden ${
                scrolled
                  ? "border border-border text-foreground/80"
                  : "border border-white/25 bg-white/10 text-white backdrop-blur"
              }`}
            >
              {isMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile navigation */}
        {isMenuOpen ? (
          <div className="border-t border-border bg-background/95 px-4 py-5 backdrop-blur-md md:hidden">
            <nav className="flex flex-col gap-1">
              {nav.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  hash={item.hash}
                  onClick={() => setIsMenuOpen(false)}
                  activeOptions={{ exact: item.to === "/" }}
                  activeProps={{ className: "text-brand font-semibold" }}
                  className="rounded-2xl px-4 py-3 text-sm font-medium text-foreground/80 transition-colors hover:bg-muted hover:text-brand"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="mt-4 flex items-center gap-3 border-t border-border pt-4">
              <button
                type="button"
                onClick={() => setLanguage("en")}
                className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                  current === "en"
                    ? "bg-brand/10 text-brand"
                    : "text-foreground/70"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage("ar")}
                className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                  current === "ar"
                    ? "bg-brand/10 text-brand"
                    : "text-foreground/70"
                }`}
              >
                العربية
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsMenuOpen(false);
                  setIsDemoOpen(true);
                }}
                className="ms-auto inline-flex items-center gap-1.5 rounded-full bg-highlight px-4 py-2 text-sm font-semibold text-brand-deep shadow-sm"
              >
                {t("header.demo")}
              </button>
            </div>
          </div>
        ) : null}
      </header>

      {/* 4️⃣ إدراج مكون النافذة المنبثقة */}
      <DemoModal isOpen={isDemoOpen} onClose={() => setIsDemoOpen(false)} />
    </>
  );
}