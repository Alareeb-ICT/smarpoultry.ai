// src/utils/helpdesk.ts
import { createServerFn } from "@tanstack/react-start";
import { createOdooTicket, HelpdeskTicketData } from "../lib/helpdesk";

export const submitHelpdeskTicket = createServerFn({ method: "POST" })
  .validator((data: HelpdeskTicketData) => {
    if (!data.fullName || !data.email || !data.company) {
      throw new Error("الرجاء تعبئة الحقول المطلوبة (الاسم، البريد، الشركة)");
    }
    return data;
  })
  .handler(async ({ data }) => {
    try {
      const ticketId = await createOdooTicket(data);
      return { success: true, ticketId };
    } catch (error: any) {
      console.error("Odoo Helpdesk Integration Error:", error);
      throw new Error(error.message || "حدث خطأ غير متوقع في السيرفر");
    }
  });