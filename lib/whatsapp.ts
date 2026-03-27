import { normalizePhoneForWhatsApp } from "./phone";

export function buildWhatsAppUrl(phone: string, message: string): string {
  const n = normalizePhoneForWhatsApp(phone);
  if (!n) return "#";
  const text = encodeURIComponent(message);
  return `https://wa.me/${n}?text=${text}`;
}
