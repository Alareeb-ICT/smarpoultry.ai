// src/routes/resources.tsx
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { DOWNLOAD_ITEMS, DownloadItem } from "../data/downloads";

export const Route = createFileRoute("/resources")({
  component: ResourcesPage,
});

function ResourcesPage() {
  // 1️⃣ استخدام useTranslation العادية بدون تحديد namespace خاص
  const { t, i18n } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // 2️⃣ إضافة "resources." لمسارات المفاتيح
  const categories = [
    { label: t("resources.categories.all"), value: "All" },
    { label: t("resources.categories.company"), value: "Company" },
    { label: t("resources.categories.solutions"), value: "Solutions" },
    { label: t("resources.categories.technical"), value: "Technical" },
    { label: t("resources.categories.brochures"), value: "Brochures" },
  ];

  const filteredItems = DOWNLOAD_ITEMS.filter((item) => {
    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;

    // 3️⃣ ربط مفتاح العناصر الموجود في downloads.ts ("items.companyProfile") بـ "resources."
    const title = t(`resources.${item.translationKey}.title`).toLowerCase();
    const description = t(`resources.${item.translationKey}.description`).toLowerCase();
    const query = searchQuery.toLowerCase();

    const matchesSearch = title.includes(query) || description.includes(query);

    return matchesCategory && matchesSearch;
  });

  return (
    <div
      className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8"
      dir={i18n.language === "ar" ? "rtl" : "ltr"}
    >
      {/* Header */}
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
          {t("resources.title")}
        </h1>
        <p className="text-lg text-gray-600">
          {t("resources.subtitle")}
        </p>
      </div>

      {/* Filter and Search Controls */}
      <div className="max-w-5xl mx-auto mb-8 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="w-full md:w-1/3">
          <input
            type="text"
            placeholder={t("resources.searchPlaceholder")}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2 justify-center">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setSelectedCategory(cat.value)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === cat.value
                  ? "bg-blue-600 text-white"
                  : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Items Grid */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.length > 0 ? (
          filteredItems.map((item) => (
            <DocumentCard key={item.id} item={item} />
          ))
        ) : (
          <div className="col-span-full text-center py-12 text-gray-500">
            {t("resources.noResults")}
          </div>
        )}
      </div>
    </div>
  );
}

function DocumentCard({ item }: { item: DownloadItem }) {
  const { t } = useTranslation();

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col justify-between hover:shadow-md transition-shadow">
      <div>
        <div className="flex justify-between items-center mb-4">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-semibold bg-red-100 text-red-800">
            {item.fileType}
          </span>
          <span className="text-xs text-gray-400">{item.fileSize}</span>
        </div>

        <h3 className="text-lg font-bold text-gray-900 mb-2 leading-snug">
          {t(`resources.${item.translationKey}.title`)}
        </h3>

        <p className="text-sm text-gray-600 mb-6 line-clamp-3">
          {t(`resources.${item.translationKey}.description`)}
        </p>
      </div>

      <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
        <span className="text-xs text-gray-400">
          {t("resources.updatedAt")}: {item.updatedAt}
        </span>
        <a
          href={item.fileUrl}
          download
          className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 hover:bg-blue-100 font-semibold text-sm px-4 py-2 rounded-lg transition-colors"
        >
          <span>{t("resources.download")}</span>
          <svg className="w-4 h-4 rtl:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
        </a>
      </div>
    </div>
  );
}