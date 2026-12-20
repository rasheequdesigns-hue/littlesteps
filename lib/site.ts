/**
 * Site-wide runtime configuration.
 *
 * Anything the school can change without a code change is read from
 * environment variables (see .env.example). Defaults below are clearly
 * marked placeholders so nothing looks "official" until it is verified.
 */

/** WhatsApp number in international format without "+" or spaces. */
export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/[^\d]/g, "") || "919000000000";

/** Whether the WhatsApp number is still the demo placeholder. */
export const WHATSAPP_IS_PLACEHOLDER =
  WHATSAPP_NUMBER === "919000000000";

/** Official school phone number shown in the footer. */
export const SCHOOL_PHONE =
  process.env.NEXT_PUBLIC_SCHOOL_PHONE || "+91 90000 00000";

/** Whether the phone number is still the demo placeholder. */
export const PHONE_IS_PLACEHOLDER = SCHOOL_PHONE.includes("90000 00000");

/** Contact e-mail (placeholder until the unit provides a real mailbox). */
export const SCHOOL_EMAIL = "littlesteps.puliyattukulam@example.com";

/**
 * Optional POST endpoint for admission enquiries.
 * Compatible with Supabase Edge Functions, Formspree or any REST API.
 * Empty string => the form runs in demo mode (confirmation only).
 */
export const ENQUIRY_ENDPOINT = process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT || "";

/** Build a wa.me deep link with an optional pre-filled message. */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
