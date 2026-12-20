import { supabase } from "@/lib/supabase";
import { SCHOOL_EMAIL, SCHOOL_PHONE, WHATSAPP_NUMBER } from "@/lib/site";

export const SITE_SETTINGS_STORAGE_KEY = "ls_site_settings";

export interface FooterLinkItem {
  label: string;
  href: string;
}

export interface HoursRowItem {
  label: string;
  value: string;
}

export interface SiteSettings {
  brandFullName: string;
  tagline: string;
  phone: string;
  whatsappNumber: string;
  whatsappPretext: string;
  email: string;
  addressLine1: string;
  addressLine2: string;
  addressLine3: string;
  mapPlaceholderTitle: string;
  mapNote: string;
  mapUrl: string;
  mentorshipTitle: string;
  mentorshipBody: string;
  copyrightText: string;
  builtNote: string;
  quickLinks: FooterLinkItem[];
  hours: HoursRowItem[];
}

export const defaultSiteSettings: SiteSettings = {
  brandFullName: "Little Steps Pre-Primary School",
  tagline: "Big Dreams Begin Here.",
  phone: SCHOOL_PHONE,
  whatsappNumber: WHATSAPP_NUMBER,
  whatsappPretext:
    "Assalamu Alaikum, I would like to enquire about admissions at Little Steps Pre-Primary School.",
  email: SCHOOL_EMAIL,
  addressLine1: "Little Steps Pre-Primary School",
  addressLine2: "SKSSF Puliyattukulam Unit, Puliyattukulam",
  addressLine3: "Malappuram, Kerala, India",
  mapPlaceholderTitle: "Puliyattukulam, Malappuram",
  mapNote: "Replace with your verified Google Maps pin or embed once confirmed.",
  mapUrl: "",
  mentorshipTitle: "Academic & Value Mentorship",
  mentorshipBody:
    "Guided by the SKSSF Trend State Committee for joyful, safe, and value-rooted early childhood learning.",
  copyrightText: "All rights reserved.",
  builtNote: "SKSSF Puliyattukulam Unit · Malappuram, Kerala",
  quickLinks: [
    { label: "About", href: "/about" },
    { label: "Learning", href: "/learning" },
    { label: "Activities", href: "/activities" },
    { label: "Gallery", href: "/gallery" },
    { label: "Admissions", href: "/admissions" },
    { label: "Contact", href: "/contact" },
  ],
  hours: [
    { label: "Mon – Fri", value: "8:30 AM – 1:00 PM" },
    { label: "Saturday", value: "9:00 AM – 12:00 PM" },
    { label: "Sunday", value: "Closed" },
  ],
};

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

export function buildWhatsappUrl(number: string, message?: string): string {
  const digits = (number || WHATSAPP_NUMBER).replace(/[^\d]/g, "");
  const base = `https://wa.me/${digits || WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/**
 * Extracts a usable Google Maps iframe embed URL from whatever the admin enters:
 * - Full `<iframe src="...">` embed snippet
 * - Direct `google.com/maps/embed` URL
 * - Google Maps URL with `@lat,lng` or `?q=...`
 * - Falls back to embedding the school address if a short link is given.
 */
export function getMapEmbedUrl(mapUrl?: string, fallbackQuery?: string): string {
  const raw = (mapUrl || "").trim();

  if (raw) {
    // Handle pasted <iframe ... src="..."> snippet
    const iframeMatch = raw.match(/src=["']([^"']+)["']/i);
    const cleaned = iframeMatch ? iframeMatch[1] : raw;

    if (
      cleaned.includes("/maps/embed") ||
      cleaned.includes("output=embed")
    ) {
      return cleaned;
    }

    // Extract @lat,lng from standard Google Maps share links
    const coordMatch = cleaned.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
    if (coordMatch) {
      return `https://maps.google.com/maps?q=${coordMatch[1]},${coordMatch[2]}&z=16&output=embed`;
    }

    // Extract ?q=... or ?query=...
    try {
      const parsed = new URL(cleaned);
      const q = parsed.searchParams.get("q") || parsed.searchParams.get("query");
      if (q) {
        return `https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=16&output=embed`;
      }
      // Extract /place/Place+Name/
      const placeMatch = parsed.pathname.match(/\/place\/([^/]+)/);
      if (placeMatch) {
        const placeName = decodeURIComponent(placeMatch[1].replace(/\+/g, " "));
        return `https://maps.google.com/maps?q=${encodeURIComponent(placeName)}&z=16&output=embed`;
      }
    } catch {
      // Not a URL; treat as a plain place search query
      return `https://maps.google.com/maps?q=${encodeURIComponent(cleaned)}&z=16&output=embed`;
    }
  }

  const query = (fallbackQuery || "Puliyattukulam, Malappuram, Kerala").trim();
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=15&output=embed`;
}

export function getMapLinkUrl(mapUrl?: string, fallbackQuery?: string): string {
  const raw = (mapUrl || "").trim();
  if (raw) {
    const iframeMatch = raw.match(/src=["']([^"']+)["']/i);
    const cleaned = iframeMatch ? iframeMatch[1] : raw;
    if (/^https?:\/\//i.test(cleaned)) return cleaned;
  }
  const query = (fallbackQuery || "Puliyattukulam, Malappuram, Kerala").trim();
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

function mergeSettings(raw: Partial<SiteSettings> | null | undefined): SiteSettings {
  if (!raw || typeof raw !== "object") return defaultSiteSettings;
  return {
    ...defaultSiteSettings,
    ...raw,
    quickLinks: Array.isArray(raw.quickLinks)
      ? raw.quickLinks.filter((l) => l && typeof l.label === "string" && typeof l.href === "string")
      : defaultSiteSettings.quickLinks,
    hours: Array.isArray(raw.hours)
      ? raw.hours.filter((h) => h && typeof h.label === "string" && typeof h.value === "string")
      : defaultSiteSettings.hours,
  };
}

function readLocalSettings(): SiteSettings | null {
  if (!isBrowser()) return null;
  try {
    const raw = localStorage.getItem(SITE_SETTINGS_STORAGE_KEY);
    if (!raw) return null;
    return mergeSettings(JSON.parse(raw));
  } catch {
    return null;
  }
}

function writeLocalSettings(settings: SiteSettings): void {
  if (!isBrowser()) return;
  try {
    localStorage.setItem(SITE_SETTINGS_STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // ignore storage errors
  }
}

function notifySettingsChange(): void {
  if (isBrowser()) {
    window.dispatchEvent(new CustomEvent("ls-settings-updated"));
  }
}

export async function fetchSiteSettings(): Promise<{
  settings: SiteSettings;
  source: "supabase" | "local" | "default";
  error?: string;
}> {
  if (supabase) {
    const { data, error } = await supabase
      .from("site_settings")
      .select("settings")
      .eq("id", "default")
      .maybeSingle();

    if (!error && data && data.settings) {
      const merged = mergeSettings(data.settings as Partial<SiteSettings>);
      writeLocalSettings(merged);
      return { settings: merged, source: "supabase" };
    }
    if (error) {
      const cached = readLocalSettings();
      return {
        settings: cached ?? defaultSiteSettings,
        source: cached ? "local" : "default",
        error: error.message,
      };
    }
  }

  const cached = readLocalSettings();
  if (cached) return { settings: cached, source: "local" };
  return { settings: defaultSiteSettings, source: "default" };
}

export async function saveSiteSettings(
  next: SiteSettings
): Promise<{ settings: SiteSettings; error?: string }> {
  const clean = mergeSettings(next);
  writeLocalSettings(clean);
  notifySettingsChange();

  if (supabase) {
    const { error } = await supabase
      .from("site_settings")
      .upsert(
        {
          id: "default",
          settings: clean,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "id" }
      );
    if (error) {
      return { settings: clean, error: error.message };
    }
  }

  return { settings: clean };
}
