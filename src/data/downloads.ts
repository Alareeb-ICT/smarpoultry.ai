// src/data/downloads.ts

export interface DownloadItem {
  id: string;
  translationKey: string; // مفتاح الترجمة الخاص بالعنوان والوصف
  category: "Company" | "Solutions" | "Technical" | "Brochures";
  fileUrl: string;
  fileSize: string;
  fileType: string;
  updatedAt: string;
}

export const DOWNLOAD_ITEMS: DownloadItem[] = [
  {
    id: "company-profile",
    translationKey: "items.companyProfile", // 👈 تم التعديل هنا (إزالة resources.)
    category: "Company",
    fileUrl: "/downloads/SmartPoultry_Company_Profile.pdf",
    fileSize: "4.2 MB",
    fileType: "PDF",
    updatedAt: "2026-08",
  },
  {
    id: "lorawan-guide",
    translationKey: "items.lorawanGuide", // 👈 تم التعديل هنا (إزالة resources.)
    category: "Technical",
    fileUrl: "/downloads/LoRaWAN_Deployment_Guide.pdf",
    fileSize: "2.8 MB",
    fileType: "PDF",
    updatedAt: "2026-07",
  },
];