import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function WhatsAppButton({
  phone,
  message,
  className = "",
}: {
  phone: string;
  message: string;
  className?: string;
}) {
  const href = buildWhatsAppUrl(phone, message);
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-4 py-3.5 text-base font-semibold text-white shadow-sm transition active:scale-[0.99] ${className}`}
    >
      <span aria-hidden>💬</span>
      Mensagem no WhatsApp
    </a>
  );
}
