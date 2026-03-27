/** Digits only for wa.me — prepends Brazil 55 when local 10–11 digit numbers. */
export function normalizePhoneForWhatsApp(input: string): string {
  const digits = input.replace(/\D/g, "");
  if (!digits) return "";
  if (digits.length >= 12 && digits.length <= 15) return digits;
  if (digits.length >= 10 && digits.length <= 11) return `55${digits}`;
  return digits;
}
