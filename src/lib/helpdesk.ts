// src/lib/helpdesk.ts

export interface HelpdeskTicketData {
  fullName: string;
  company: string;
  email: string;
  phone?: string;
  jobTitle?: string;
  country?: string;
  farmName?: string;
  farmType?: string;
  houses?: string;
  priority?: string;
  message?: string;
  notes?: string;
  demo?: boolean;
}

export async function createOdooTicket(data: HelpdeskTicketData): Promise<number> {
  const odooUrl = (process.env.ODOO_URL || process.env.VITE_ODOO_URL || "").replace(/\/+$/, "");
  const db = process.env.ODOO_DB || process.env.VITE_ODOO_DB || "";
  const apiKey =
    process.env.ODOO_API_KEY ||
    process.env.ODOO_PASSWORD ||
    process.env.VITE_ODOO_PASSWORD ||
    "";

  const TAG_NAME = "smart poultry";

  if (!odooUrl || !db || !apiKey) {
    throw new Error("بيانات الاتصال بـ Odoo غير مكتملة في ملف .env");
  }

  const userMessage = data.message || data.notes || "لا توجد رسالة إضافية";

  try {
    // ---------------------------------------------------------
    // الخطوة 1: البحث عن الوسم (Tag) في Helpdesk أو إنشاؤه
    // ---------------------------------------------------------
    const searchTagPayload = {
      jsonrpc: "2.0",
      method: "call",
      params: {
        service: "object",
        method: "execute_kw",
        args: [
          db,
          2,
          apiKey,
          "helpdesk.tag",
          "search",
          [[["name", "=", TAG_NAME]]],
        ],
      },
      id: Math.floor(Math.random() * 1000000),
    };

    const searchTagResponse = await fetch(`${odooUrl}/jsonrpc`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(searchTagPayload),
    });

    const searchTagResult = await searchTagResponse.json();
    let tagCommand = [0, 0, { name: TAG_NAME }];
    if (searchTagResult.result && searchTagResult.result.length > 0) {
      tagCommand = [4, searchTagResult.result[0]];
    }

    // ---------------------------------------------------------
    // الخطوة 2: البحث عن الشريك (Partner) أو إنشاؤه باسم الشركة
    // ---------------------------------------------------------
    const searchPartnerPayload = {
      jsonrpc: "2.0",
      method: "call",
      params: {
        service: "object",
        method: "execute_kw",
        args: [
          db,
          2,
          apiKey,
          "res.partner",
          "search",
          [[["name", "=", data.company]]],
        ],
      },
      id: Math.floor(Math.random() * 1000000),
    };

    const searchPartnerResponse = await fetch(`${odooUrl}/jsonrpc`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(searchPartnerPayload),
    });

    const searchPartnerResult = await searchPartnerResponse.json();
    let partnerId: number;

    if (searchPartnerResult.result && searchPartnerResult.result.length > 0) {
      partnerId = searchPartnerResult.result[0];
    } else {
      const createPartnerPayload = {
        jsonrpc: "2.0",
        method: "call",
        params: {
          service: "object",
          method: "execute_kw",
          args: [
            db,
            2,
            apiKey,
            "res.partner",
            "create",
            [
              {
                name: data.company,
                email: data.email,
                phone: data.phone || "",
                is_company: true,
              },
            ],
          ],
        },
        id: Math.floor(Math.random() * 1000000),
      };

      const createPartnerResponse = await fetch(`${odooUrl}/jsonrpc`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(createPartnerPayload),
      });

      const createPartnerResult = await createPartnerResponse.json();
      partnerId = createPartnerResult.result;
    }

    const htmlDescription = `
      <strong>معلومات العميل والمنشأة:</strong><br/>
      <ul>
        <li><strong>الاسم:</strong> ${data.fullName}</li>
        <li><strong>الشركة:</strong> ${data.company}</li>
        <li><strong>المسمى الوظيفي:</strong> ${data.jobTitle || "غير محدد"}</li>
        <li><strong>الدولة:</strong> ${data.country || "غير محدد"}</li>
        <li><strong>اسم المزرعة:</strong> ${data.farmName || "غير محدد"}</li>
        <li><strong>نوع المزرعة:</strong> ${data.farmType || "غير محدد"}</li>
        <li><strong>عدد العنابر:</strong> ${data.houses || "غير محدد"}</li>
        <li><strong>طلب عرض توضيحي (Demo):</strong> ${data.demo ? "نعم" : "لا"}</li>
      </ul>
      <br/>
      <strong>نص الرسالة:</strong><br/>
      <p>${userMessage}</p>
    `.trim();

    // ---------------------------------------------------------
    // الخطوة 3: إنشاء تذكرة Helpdesk
    // ---------------------------------------------------------
    const createTicketPayload = {
      jsonrpc: "2.0",
      method: "call",
      params: {
        service: "object",
        method: "execute_kw",
        args: [
          db,
          2,
          apiKey,
          "helpdesk.ticket",
          "create",
          [
            {
              name: `طلب دعم/استفسار: ${data.fullName} - ${data.company}`,
              partner_id: partnerId,
              partner_name: data.company,
              partner_email: data.email,
              partner_phone: data.phone || "",
              priority: String(data.priority ?? "0"),
              tag_ids: [tagCommand],
              description: htmlDescription,
            },
          ],
        ],
      },
      id: Math.floor(Math.random() * 1000000),
    };

    const ticketResponse = await fetch(`${odooUrl}/jsonrpc`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(createTicketPayload),
    });

    const ticketResult = await ticketResponse.json();

    if (ticketResult.error) {
      console.error("Odoo Helpdesk Ticket API Error:", ticketResult.error);
      throw new Error(
        ticketResult.error.data?.message ||
          ticketResult.error.message ||
          "خطأ أثناء إنشاء تذكرة Odoo"
      );
    }

    // ---------------------------------------------------------
    // الخطوة 4: إنشاء Lead جديدة في نظام CRM
    // ---------------------------------------------------------
    try {
      const createLeadPayload = {
        jsonrpc: "2.0",
        method: "call",
        params: {
          service: "object",
          method: "execute_kw",
          args: [
            db,
            2,
            apiKey,
            "crm.lead",
            "create",
            [
              {
                name: `عميل محتمل / استفسار: ${data.fullName} - ${data.company}`,
                partner_id: partnerId,
                contact_name: data.fullName,
                email_from: data.email,
                phone: data.phone || "",
                priority: String(data.priority ?? "0"),
                type: "lead", // يضمن تسجيلها كـ Lead داخل الـ CRM
                description: htmlDescription,
              },
            ],
          ],
        },
        id: Math.floor(Math.random() * 1000000),
      };

      const leadResponse = await fetch(`${odooUrl}/jsonrpc`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(createLeadPayload),
      });

      const leadResult = await leadResponse.json();
      if (leadResult.error) {
        console.error("Odoo CRM Lead API Error:", leadResult.error);
      }
    } catch (crmError) {
      console.error("Failed to create CRM Lead:", crmError);
      // تجميع أخطاء الـ CRM حتى لا تتسبب في فشل النمط كاملاً إذا كانت التذكرة قد أُنشئت بنجاح
    }

    return ticketResult.result as number;
  } catch (error: any) {
    console.error("Odoo Connection Exception:", error);
    throw new Error(error.message || "فشل الاتصال بنظام أودو");
  }
}