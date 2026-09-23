// src/utils/formHandler.ts
import { createServerFn } from "@tanstack/react-start";
import { sendEmailToBizDev, ContactFormData } from "../lib/email";

export const handleFormSubmission = createServerFn({ method: "POST" })
  .validator((data: ContactFormData): ContactFormData => {
    // 1. التحقق من الحقول الأساسية العامة
    if (!data.fullName || !data.email) {
      throw new Error("الرجاء تعبئة الحقول الأساسية: الاسم والبريد الإلكتروني");
    }

    // 2. التحقق الخاص بنموذج طلب الـ Demo
    if (data.isDemoRequest && (!data.company || !data.phone)) {
      throw new Error("الرجاء إدخال اسم الشركة ورقم الهاتف لطلب العرض التوضيحي");
    }

    return data;
  })
  .handler(async ({ data }) => {
    try {
      await sendEmailToBizDev(data);
      return { success: true, message: "تم إرسال طلبك بنجاح" };
    } catch (error: any) {
      console.error("Email Sending Error:", error);
      throw new Error(error.message || "حدث خطأ أثناء إرسال الإيميل");
    }
  });