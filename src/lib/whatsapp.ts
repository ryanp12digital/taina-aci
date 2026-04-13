/** Número em VITE_WHATSAPP_NUMBER: só dígitos, com DDI (ex. 5511999999999). */
export function getWhatsAppLink(text?: string): string {
  const raw = import.meta.env.VITE_WHATSAPP_NUMBER ?? "";
  const digits = raw.replace(/\D/g, "");
  if (!digits) return "#contato";
  const params = new URLSearchParams();
  if (text?.trim()) params.set("text", text.trim());
  const q = params.toString();
  return `https://wa.me/${digits}${q ? `?${q}` : ""}`;
}
