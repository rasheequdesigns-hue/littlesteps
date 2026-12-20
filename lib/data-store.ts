import { supabase } from "@/lib/supabase";
import {
  galleryItems as defaultGalleryItems,
  notices as defaultNotices,
  type GalleryCategory,
  type NoticeCategory,
} from "@/lib/content";

/** LocalStorage keys owned by the Little Steps dynamic store */
export const STORAGE_KEYS = {
  enquiries: "ls_enquiries",
  notices: "ls_notices",
  gallery: "ls_gallery_items",
  wiped: "ls_permanently_wiped",
} as const;

export type EnquiryStatus = "new" | "contacted" | "enrolled";

export interface StoredEnquiry {
  id?: string;
  reference: string;
  parent_name: string;
  child_name: string;
  age_class: string;
  phone: string;
  callback_time: string;
  message?: string;
  consent?: boolean;
  status: EnquiryStatus;
  created_at?: string;
}

export interface StoredNotice {
  id: string;
  title_en: string;
  title_ml: string;
  body_en: string;
  body_ml: string;
  category: NoticeCategory;
  icon: string;
  date_label: string;
  meta_label?: string;
  pinned: boolean;
  created_at?: string;
  isPlaceholder?: boolean;
}

export interface StoredGalleryItem {
  id: string;
  src: string;
  alt_en: string;
  alt_ml: string;
  caption_en: string;
  caption_ml: string;
  category: GalleryCategory;
  created_at?: string;
  isPlaceholder?: boolean;
}

/* ----------------------------------------------------------- Helpers */

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

export function isPermanentlyWiped(): boolean {
  if (!isBrowser()) return false;
  try {
    return localStorage.getItem(STORAGE_KEYS.wiped) === "1";
  } catch {
    return false;
  }
}

function readLocal<T>(key: string): T[] | null {
  if (!isBrowser()) return null;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function writeLocal<T>(key: string, items: T[]): void {
  if (!isBrowser()) return;
  try {
    localStorage.setItem(key, JSON.stringify(items));
  } catch {
    // ignore storage quota / privacy mode errors
  }
}

function seedNotices(): StoredNotice[] {
  return defaultNotices.map((n) => ({
    id: n.id,
    title_en: n.title.en,
    title_ml: n.title.ml,
    body_en: n.body.en,
    body_ml: n.body.ml,
    category: n.category,
    icon: n.icon,
    date_label: n.date.en,
    meta_label: n.meta?.en || "",
    pinned: Boolean(n.pinned),
    isPlaceholder: n.isPlaceholder,
  }));
}

function seedGallery(): StoredGalleryItem[] {
  return defaultGalleryItems.map((g) => ({
    id: g.id,
    src: g.src,
    alt_en: g.alt.en,
    alt_ml: g.alt.ml,
    caption_en: g.caption.en,
    caption_ml: g.caption.ml,
    category: g.category,
    isPlaceholder: true,
  }));
}

function notifyChange(): void {
  if (isBrowser()) {
    window.dispatchEvent(new CustomEvent("ls-data-updated"));
  }
}

/* ----------------------------------------------------------- Notices */

export async function fetchNotices(): Promise<{
  items: StoredNotice[];
  source: "supabase" | "local" | "default" | "wiped";
  error?: string;
}> {
  if (supabase) {
    const { data, error } = await supabase
      .from("notices")
      .select("*")
      .order("pinned", { ascending: false })
      .order("created_at", { ascending: false });

    if (!error && data) {
      writeLocal(STORAGE_KEYS.notices, data);
      return { items: data as StoredNotice[], source: "supabase" };
    }
    // Table may not exist yet; fall through cleanly
    if (error && !isPermanentlyWiped()) {
      const cached = readLocal<StoredNotice>(STORAGE_KEYS.notices);
      if (cached) return { items: cached, source: "local", error: error.message };
      return { items: seedNotices(), source: "default", error: error.message };
    }
  }

  if (isPermanentlyWiped()) {
    return { items: [], source: "wiped" };
  }

  const cached = readLocal<StoredNotice>(STORAGE_KEYS.notices);
  if (cached) return { items: cached, source: "local" };

  return { items: seedNotices(), source: "default" };
}

export async function createNotice(
  input: Omit<StoredNotice, "id" | "created_at">
): Promise<{ item?: StoredNotice; error?: string }> {
  if (isBrowser()) {
    try {
      localStorage.removeItem(STORAGE_KEYS.wiped);
    } catch {
      // ignore
    }
  }

  if (supabase) {
    const { data, error } = await supabase
      .from("notices")
      .insert([
        {
          title_en: input.title_en,
          title_ml: input.title_ml || input.title_en,
          body_en: input.body_en,
          body_ml: input.body_ml || input.body_en,
          category: input.category,
          icon: input.icon || "megaphone",
          date_label: input.date_label,
          meta_label: input.meta_label || "",
          pinned: input.pinned,
        },
      ])
      .select()
      .single();

    if (!error && data) {
      const current = readLocal<StoredNotice>(STORAGE_KEYS.notices) ?? [];
      writeLocal(STORAGE_KEYS.notices, [data as StoredNotice, ...current]);
      notifyChange();
      return { item: data as StoredNotice };
    }
    // Fall back to localStorage with a warning message
    const localItem: StoredNotice = {
      ...input,
      id: `local-${Date.now()}`,
      created_at: new Date().toISOString(),
    };
    const current = readLocal<StoredNotice>(STORAGE_KEYS.notices) ?? [];
    writeLocal(STORAGE_KEYS.notices, [localItem, ...current]);
    notifyChange();
    return { item: localItem, error: error?.message };
  }

  const localItem: StoredNotice = {
    ...input,
    id: `local-${Date.now()}`,
    created_at: new Date().toISOString(),
  };
  const current = readLocal<StoredNotice>(STORAGE_KEYS.notices) ?? [];
  writeLocal(STORAGE_KEYS.notices, [localItem, ...current]);
  notifyChange();
  return { item: localItem };
}

export async function deleteNotice(id: string): Promise<{ error?: string }> {
  let err: string | undefined;
  if (supabase && !id.startsWith("local-") && !id.startsWith("n")) {
    const { error } = await supabase.from("notices").delete().eq("id", id);
    if (error) err = error.message;
  }
  const current = readLocal<StoredNotice>(STORAGE_KEYS.notices) ?? [];
  writeLocal(
    STORAGE_KEYS.notices,
    current.filter((item) => item.id !== id)
  );
  notifyChange();
  return { error: err };
}

/* ----------------------------------------------------------- Gallery */

export async function fetchGallery(): Promise<{
  items: StoredGalleryItem[];
  source: "supabase" | "local" | "default" | "wiped";
  error?: string;
}> {
  if (supabase) {
    const { data, error } = await supabase
      .from("gallery_items")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) {
      writeLocal(STORAGE_KEYS.gallery, data);
      return { items: data as StoredGalleryItem[], source: "supabase" };
    }
    if (error && !isPermanentlyWiped()) {
      const cached = readLocal<StoredGalleryItem>(STORAGE_KEYS.gallery);
      if (cached) return { items: cached, source: "local", error: error.message };
      return { items: seedGallery(), source: "default", error: error.message };
    }
  }

  if (isPermanentlyWiped()) {
    return { items: [], source: "wiped" };
  }

  const cached = readLocal<StoredGalleryItem>(STORAGE_KEYS.gallery);
  if (cached) return { items: cached, source: "local" };

  return { items: seedGallery(), source: "default" };
}

export async function createGalleryItem(
  input: Omit<StoredGalleryItem, "id" | "created_at">
): Promise<{ item?: StoredGalleryItem; error?: string }> {
  if (isBrowser()) {
    try {
      localStorage.removeItem(STORAGE_KEYS.wiped);
    } catch {
      // ignore
    }
  }

  if (supabase) {
    const { data, error } = await supabase
      .from("gallery_items")
      .insert([
        {
          src: input.src,
          alt_en: input.alt_en,
          alt_ml: input.alt_ml || input.alt_en,
          caption_en: input.caption_en,
          caption_ml: input.caption_ml || input.caption_en,
          category: input.category,
        },
      ])
      .select()
      .single();

    if (!error && data) {
      const current = readLocal<StoredGalleryItem>(STORAGE_KEYS.gallery) ?? [];
      writeLocal(STORAGE_KEYS.gallery, [data as StoredGalleryItem, ...current]);
      notifyChange();
      return { item: data as StoredGalleryItem };
    }
    const localItem: StoredGalleryItem = {
      ...input,
      id: `local-${Date.now()}`,
      created_at: new Date().toISOString(),
    };
    const current = readLocal<StoredGalleryItem>(STORAGE_KEYS.gallery) ?? [];
    writeLocal(STORAGE_KEYS.gallery, [localItem, ...current]);
    notifyChange();
    return { item: localItem, error: error?.message };
  }

  const localItem: StoredGalleryItem = {
    ...input,
    id: `local-${Date.now()}`,
    created_at: new Date().toISOString(),
  };
  const current = readLocal<StoredGalleryItem>(STORAGE_KEYS.gallery) ?? [];
  writeLocal(STORAGE_KEYS.gallery, [localItem, ...current]);
  notifyChange();
  return { item: localItem };
}

export async function deleteGalleryItem(id: string): Promise<{ error?: string }> {
  let err: string | undefined;
  if (supabase && !id.startsWith("local-") && !id.startsWith("g")) {
    const { error } = await supabase.from("gallery_items").delete().eq("id", id);
    if (error) err = error.message;
  }
  const current = readLocal<StoredGalleryItem>(STORAGE_KEYS.gallery) ?? [];
  writeLocal(
    STORAGE_KEYS.gallery,
    current.filter((item) => item.id !== id)
  );
  notifyChange();
  return { error: err };
}

/* --------------------------------------------------------- Enquiries */

export async function fetchEnquiries(): Promise<{
  items: StoredEnquiry[];
  source: "supabase" | "local" | "wiped";
  error?: string;
}> {
  if (supabase) {
    const { data, error } = await supabase
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) {
      writeLocal(STORAGE_KEYS.enquiries, data);
      return { items: data as StoredEnquiry[], source: "supabase" };
    }
    if (error) {
      const cached = readLocal<StoredEnquiry>(STORAGE_KEYS.enquiries) ?? [];
      return { items: cached, source: "local", error: error.message };
    }
  }

  if (isPermanentlyWiped()) {
    return { items: [], source: "wiped" };
  }

  return { items: readLocal<StoredEnquiry>(STORAGE_KEYS.enquiries) ?? [], source: "local" };
}

export async function createEnquiry(
  input: Omit<StoredEnquiry, "id" | "created_at" | "status">
): Promise<{ item?: StoredEnquiry; error?: string }> {
  if (isBrowser()) {
    try {
      localStorage.removeItem(STORAGE_KEYS.wiped);
    } catch {
      // ignore
    }
  }

  if (supabase) {
    const { data, error } = await supabase
      .from("enquiries")
      .insert([
        {
          reference: input.reference,
          parent_name: input.parent_name,
          child_name: input.child_name,
          age_class: input.age_class,
          phone: input.phone,
          callback_time: input.callback_time,
          message: input.message || "",
          consent: Boolean(input.consent ?? true),
          status: "new",
        },
      ])
      .select()
      .single();

    if (!error && data) {
      const current = readLocal<StoredEnquiry>(STORAGE_KEYS.enquiries) ?? [];
      writeLocal(STORAGE_KEYS.enquiries, [data as StoredEnquiry, ...current]);
      notifyChange();
      return { item: data as StoredEnquiry };
    }
    const localItem: StoredEnquiry = {
      ...input,
      id: `local-${Date.now()}`,
      status: "new",
      created_at: new Date().toISOString(),
    };
    const current = readLocal<StoredEnquiry>(STORAGE_KEYS.enquiries) ?? [];
    writeLocal(STORAGE_KEYS.enquiries, [localItem, ...current]);
    notifyChange();
    return { item: localItem, error: error?.message };
  }

  const localItem: StoredEnquiry = {
    ...input,
    id: `local-${Date.now()}`,
    status: "new",
    created_at: new Date().toISOString(),
  };
  const current = readLocal<StoredEnquiry>(STORAGE_KEYS.enquiries) ?? [];
  writeLocal(STORAGE_KEYS.enquiries, [localItem, ...current]);
  notifyChange();
  return { item: localItem };
}

export async function updateEnquiryStatus(
  reference: string,
  status: EnquiryStatus
): Promise<{ error?: string }> {
  let err: string | undefined;
  if (supabase) {
    const { error } = await supabase
      .from("enquiries")
      .update({ status })
      .eq("reference", reference);
    if (error) err = error.message;
  }
  const current = readLocal<StoredEnquiry>(STORAGE_KEYS.enquiries) ?? [];
  writeLocal(
    STORAGE_KEYS.enquiries,
    current.map((e) => (e.reference === reference ? { ...e, status } : e))
  );
  notifyChange();
  return { error: err };
}

/* ------------------------------------------- One-Time Permanent Wipe */

export interface WipeReport {
  supabaseErrors: string[];
  localCleared: boolean;
}

/**
 * Permanently deletes ALL updatable content (Gallery, Announcements,
 * Admission Enquiries) from Supabase, localStorage, and sets a wipe marker
 * so demo/placeholder seed records do not reappear on the public site.
 */
export async function wipeAllUpdatableData(): Promise<WipeReport> {
  const supabaseErrors: string[] = [];

  if (supabase) {
    const tables = ["gallery_items", "notices", "enquiries"] as const;
    for (const table of tables) {
      // Delete every row matching non-null id
      const { error } = await supabase
        .from(table)
        .delete()
        .not("id", "is", null);
      if (error) {
        supabaseErrors.push(`${table}: ${error.message}`);
      }
    }
  }

  let localCleared = false;
  if (isBrowser()) {
    try {
      localStorage.setItem(STORAGE_KEYS.notices, JSON.stringify([]));
      localStorage.setItem(STORAGE_KEYS.gallery, JSON.stringify([]));
      localStorage.setItem(STORAGE_KEYS.enquiries, JSON.stringify([]));
      localStorage.setItem(STORAGE_KEYS.wiped, "1");
      localCleared = true;
    } catch {
      localCleared = false;
    }
  }

  notifyChange();
  return { supabaseErrors, localCleared };
}
