// src/lib/email.ts
import nodemailer from "nodemailer";

export interface ContactFormData {
  fullName: string;
  email: string;
  company?: string;
  phone?: string;
  jobTitle?: string;
  country?: string;
  farmName?: string;
  farmType?: string;
  houses?: string;
  message?: string;
  isDemoRequest?: boolean;
}

export async function sendEmailToBizDev(data: ContactFormData) {
  // الإعدادات الافتراضية الخاصة بـ Microsoft 365
  const host = process.env.SMTP_HOST || "smtp.office365.com";
  const port = Number(process.env.SMTP_PORT) || 587;

  // 1. تهيئة خادم البريد لـ Microsoft 365 (SMTP STARTTLS)
  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465, // false لمنفذ 587 في Microsoft 365
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
    tls: {
      ciphers: "SSLv3",
      rejectUnauthorized: false,
    },
  });

  // المستلم الأساسي (BD) والمستلم في الـ CC (PMO)
  const targetEmail = process.env.BUSINESS_DEV_EMAIL;
  const pmoEmail = process.env.PMO_EMAIL;

  const subjectType = data.isDemoRequest ? "طلب Demo جديد" : "استفسار جديد (Contact Us)";
  const companyName = data.company ? ` - ${data.company}` : "";

  // 2. تصميم قالب الإيميل (HTML)
  const htmlTemplate = `
    <div dir="rtl" style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
      <h2 style="color: #1a56db;">${subjectType}</h2>
      <hr style="border: 0; border-top: 1px solid #eee;" />
      <p><strong>بيانات المُرسِل:</strong></p>
      <ul style="list-style-type: none; padding-right: 0;">
        <li><strong>الاسم:</strong> ${data.fullName}</li>
        <li><strong>البريد الإلكتروني:</strong> <a href="mailto:${data.email}">${data.email}</a></li>
        <li><strong>اسم الشركة:</strong> ${data.company || "غير محدد"}</li>
        <li><strong>رقم الهاتف:</strong> ${data.phone || "غير محدد"}</li>
        <li><strong>المسمى الوظيفي:</strong> ${data.jobTitle || "غير محدد"}</li>
        <li><strong>الدولة:</strong> ${data.country || "غير محدد"}</li>
        ${data.farmName ? `<li><strong>اسم المزرعة:</strong> ${data.farmName}</li>` : ""}
        ${data.farmType ? `<li><strong>نوع المزرعة:</strong> ${data.farmType}</li>` : ""}
        ${data.houses ? `<li><strong>عدد العنابر:</strong> ${data.houses}</li>` : ""}
      </ul>
      <br />
      <p><strong>الرسالة / التفاصيل الإضافية:</strong></p>
      <div style="background: #f4f4f5; padding: 12px; border-radius: 6px;">
        ${data.message || "لا توجد تفاصيل إضافية"}
      </div>
    </div>
  `;

  // 3. إرسال البريد لـ BD مع إضافة CC لـ PMO
  await transporter.sendMail({
    from: `"Smart Poultry System - PMO" <${process.env.SMTP_USER}>`,
    to: targetEmail,
    ...(pmoEmail && { cc: pmoEmail }), // يتم إضافة الـ CC فقط عند توفره في .env
    replyTo: data.email, // للرد مباشرة على بريد العميل
    subject: `[${subjectType}] ${data.fullName}${companyName}`,
    html: htmlTemplate,
  });
}