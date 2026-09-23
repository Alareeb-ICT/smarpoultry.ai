// src/utils/crm.ts
import { createServerFn } from "@tanstack/react-start";
import { createOdooLead, CrmLeadData } from "../lib/crm";

export const submitCrmLead = createServerFn({ method: "POST" })
  .validator((data: CrmLeadData) => {
    if (!data.fullName || !data.email) {
      throw new Error("الرجاء تعبئة الحقول المطلوبة (الاسم والبريد الإلكتروني)");
    }
    return data;
  })
  .handler(async ({ data }) => {
    try {
      const leadId = await createOdooLead(data);
      return { success: true, leadId };
    } catch (error: any) {
      console.error("Odoo CRM Integration Error:", error);
      throw new Error(error.message || "حدث خطأ غير متوقع أثناء الإرسال لـ CRM");
    }
  });