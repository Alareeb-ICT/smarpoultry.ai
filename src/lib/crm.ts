// src/lib/crm.ts
import xmlrpc from "xmlrpc";

export interface CrmLeadData {
  fullName: string;
  email: string;
  phone?: string;
  company?: string;
  companyName?: string;
  notes?: string;
  message?: string;
  formType?: "demo" | "contact";
}

export async function createOdooLead(data: CrmLeadData): Promise<number> {
  const odooUrl = process.env.ODOO_URL || "";
  const db = process.env.ODOO_DB || "";
  const username = process.env.ODOO_USERNAME || "";
  const apiKey = process.env.ODOO_API_KEY || process.env.ODOO_PASSWORD || "";

  if (!odooUrl || !db || !username || !apiKey) {
    throw new Error("Odoo configuration environment variables are missing");
  }

  const cleanUrl = odooUrl.replace(/\/+$/, "");
  const url = new URL(cleanUrl);
  const host = url.hostname;
  const port = url.port ? parseInt(url.port, 10) : url.protocol === "https:" ? 443 : 80;
  const isSecure = url.protocol === "https:";

  const commonClient = isSecure
    ? xmlrpc.createSecureClient({ host, port, path: "/xmlrpc/2/common" })
    : xmlrpc.createClient({ host, port, path: "/xmlrpc/2/common" });

  const objectClient = isSecure
    ? xmlrpc.createSecureClient({ host, port, path: "/xmlrpc/2/object" })
    : xmlrpc.createClient({ host, port, path: "/xmlrpc/2/object" });

  // 1. المصادقة للحصول على UID
  const uid = await new Promise<number>((resolve, reject) => {
    commonClient.methodCall(
      "authenticate",
      [db, username, apiKey, {}],
      (error, value) => {
        if (error || !value) return reject(error || new Error("Odoo Authentication Failed"));
        resolve(value as number);
      }
    );
  });

  const companyName = data.company || data.companyName || "";
  const userNotes = data.notes || data.message || "Requested via website form.";
  const subjectPrefix = data.formType === "contact" ? "Contact Us" : "Demo Request";

  // 2. تجهيز الحقول الخاصة بـ crm.lead
  const leadValues = {
    name: `${subjectPrefix}: ${data.fullName} ${companyName ? `(${companyName})` : ""}`,
    contact_name: data.fullName,
    email_from: data.email,
    phone: data.phone || "",
    partner_name: companyName,
    description: userNotes,

    // الإعدادات الخاصة بـ CRM في Odoo
    team_id: 4,       // Sales Team: Smart Poultry
    company_id: 1,    // Company: Alareeb KSA
    source_id: 15,    // Lead Source: SP Website
    stage_id: 1,      // Stage: New
    type: "lead",     // Type: Lead
  };

  // 3. إنشاء الـ Lead في CRM
  return new Promise<number>((resolve, reject) => {
    objectClient.methodCall(
      "execute_kw",
      [db, uid, apiKey, "crm.lead", "create", [leadValues]],
      (error, value) => {
        if (error) return reject(error);
        resolve(value as number);
      }
    );
  });
}