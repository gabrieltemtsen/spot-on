export const DEFAULT_HELP_PHONE = "08033999525";

/**
 * Normalizes a phone number into digits suitable for wa.me links.
 * Converts Nigerian local numbers starting with "0" (11 digits) to "234...".
 */
export function toWhatsAppNumber(phone?: string | null): string {
  const raw = (phone && phone.trim()) ? phone.trim() : DEFAULT_HELP_PHONE;
  const digits = raw.replace(/\D/g, "");
  if (digits.startsWith("0") && digits.length === 11) {
    return `234${digits.slice(1)}`;
  }
  return digits || "2348033999525";
}

export function getWhatsAppHelpUrl(message?: string, phone?: string | null): string {
  const number = toWhatsAppNumber(phone);
  const text =
    message ??
    "Hi Spot-On! I need help with an order.";
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}
