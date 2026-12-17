import { contact } from "./site";

export type InquiryPayload = {
  fullName: string;
  phone: string;
  email: string;
  service: string;
  shootDate: string;
  location: string;
  budget: string;
  message: string;
};

/**
 * Builds the formatted enquiry text that is handed to WhatsApp.
 * This project is frontend-only: nothing is written to a database or a server.
 * The visitor's own WhatsApp client sends the message to the studio.
 */
export function buildInquiryMessage(data: InquiryPayload): string {
  const lines = [
    "*New Shoot Enquiry — ADVMEN STUDIO*",
    "",
    `*Name:* ${data.fullName}`,
    `*Phone:* ${data.phone}`,
    `*Email:* ${data.email || "—"}`,
    `*Service:* ${data.service}`,
    `*Preferred date:* ${data.shootDate || "Flexible"}`,
    `*Location:* ${data.location || "To be confirmed"}`,
    `*Estimated budget:* ${data.budget || "To be discussed"}`,
    "",
    "*Project details:*",
    data.message || "—",
    "",
    "— Sent from advmenstudio.com",
  ];
  return lines.join("\n");
}

export function buildWhatsAppUrl(data: InquiryPayload): string {
  return `${contact.whatsappBase}?text=${encodeURIComponent(buildInquiryMessage(data))}`;
}

/** Quick WhatsApp link with a short prefilled line (used by buttons / cards). */
export function quickWhatsAppUrl(topic?: string): string {
  const text = topic
    ? `Hi ADVMEN STUDIO, I'd like to enquire about ${topic}.`
    : "Hi ADVMEN STUDIO, I'd like to book a shoot.";
  return `${contact.whatsappBase}?text=${encodeURIComponent(text)}`;
}
