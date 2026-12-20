"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Icon, type IconName } from "@/components/icons";
import { useI18n } from "@/components/language-provider";
import { AdminShell } from "@/components/admin/admin-shell";
import { FooterSiteManager } from "@/components/admin/footer-site-manager";
import { BrandCard } from "@/components/brand/card";
import { BrandButton } from "@/components/brand/buttons";
import { FootstepsIcon } from "@/components/brand/footsteps";
import {
  createGalleryItem,
  createNotice,
  deleteGalleryItem,
  deleteNotice,
  fetchEnquiries,
  fetchGallery,
  fetchNotices,
  updateEnquiryStatus,
  wipeAllUpdatableData,
  type EnquiryStatus,
  type StoredEnquiry,
  type StoredGalleryItem,
  type StoredNotice,
} from "@/lib/data-store";
import type { GalleryCategory, NoticeCategory } from "@/lib/content";

const statusStyle: Record<EnquiryStatus, string> = {
  new: "border-sun-200 bg-sun-100 text-sun-700",
  contacted: "border-sage-200 bg-sage-100 text-sage-600",
  enrolled: "border-fresh-200 bg-fresh-100 text-fresh-700",
};

const statusOrder: EnquiryStatus[] = ["new", "contacted", "enrolled"];

export default function AdminDashboardPage() {
  const { t } = useI18n();

  const [enquiries, setEnquiries] = useState<StoredEnquiry[]>([]);
  const [notices, setNotices] = useState<StoredNotice[]>([]);
  const [gallery, setGallery] = useState<StoredGalleryItem[]>([]);
  const [source, setSource] = useState<string>("loading");
  const [syncWarning, setSyncWarning] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  // Add Notice form state
  const [showNoticeForm, setShowNoticeForm] = useState(false);
  const [noticeTitle, setNoticeTitle] = useState("");
  const [noticeBody, setNoticeBody] = useState("");
  const [noticeDate, setNoticeDate] = useState("");
  const [noticeCategory, setNoticeCategory] = useState<NoticeCategory>("general");
  const [noticePinned, setNoticePinned] = useState(false);

  // Add Gallery form state
  const [showGalleryForm, setShowGalleryForm] = useState(false);
  const [gallerySrc, setGallerySrc] = useState("");
  const [galleryCaption, setGalleryCaption] = useState("");
  const [galleryCategory, setGalleryCategory] = useState<GalleryCategory>("classrooms");

  // One-time Permanent Delete All state
  const [showWipeConfirm, setShowWipeConfirm] = useState(false);
  const [wipeInput, setWipeInput] = useState("");
  const [wipeMessage, setWipeMessage] = useState<string | null>(null);

  const loadAll = useCallback(async () => {
    const [eRes, nRes, gRes] = await Promise.all([
      fetchEnquiries(),
      fetchNotices(),
      fetchGallery(),
    ]);
    setEnquiries(eRes.items);
    setNotices(nRes.items);
    setGallery(gRes.items);

    const hasSupabase =
      eRes.source === "supabase" || nRes.source === "supabase" || gRes.source === "supabase";
    setSource(hasSupabase ? "supabase" : nRes.source);
    const err = eRes.error || nRes.error || gRes.error;
    setSyncWarning(err || null);
  }, []);

  useEffect(() => {
    loadAll();
    window.addEventListener("ls-data-updated", loadAll);
    return () => window.removeEventListener("ls-data-updated", loadAll);
  }, [loadAll]);

  const handleCycleStatus = async (row: StoredEnquiry) => {
    const idx = statusOrder.indexOf(row.status);
    const next = statusOrder[(idx + 1) % statusOrder.length];
    await updateEnquiryStatus(row.reference, next);
    await loadAll();
  };

  const handleAddNotice = async (e: FormEvent) => {
    e.preventDefault();
    if (!noticeTitle.trim() || !noticeBody.trim()) return;
    setBusy(true);
    await createNotice({
      title_en: noticeTitle.trim(),
      title_ml: noticeTitle.trim(),
      body_en: noticeBody.trim(),
      body_ml: noticeBody.trim(),
      category: noticeCategory,
      icon: noticeCategory === "event" ? "star" : noticeCategory === "admission" ? "users" : "megaphone",
      date_label: noticeDate.trim() || new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
      meta_label: "",
      pinned: noticePinned,
    });
    setNoticeTitle("");
    setNoticeBody("");
    setNoticeDate("");
    setNoticePinned(false);
    setShowNoticeForm(false);
    setBusy(false);
    await loadAll();
  };

  const handleDeleteNotice = async (id: string) => {
    await deleteNotice(id);
    await loadAll();
  };

  const handleAddGallery = async (e: FormEvent) => {
    e.preventDefault();
    if (!gallerySrc.trim() || !galleryCaption.trim()) return;
    setBusy(true);
    await createGalleryItem({
      src: gallerySrc.trim(),
      alt_en: galleryCaption.trim(),
      alt_ml: galleryCaption.trim(),
      caption_en: galleryCaption.trim(),
      caption_ml: galleryCaption.trim(),
      category: galleryCategory,
    });
    setGallerySrc("");
    setGalleryCaption("");
    setShowGalleryForm(false);
    setBusy(false);
    await loadAll();
  };

  const handleDeleteGallery = async (id: string) => {
    await deleteGalleryItem(id);
    await loadAll();
  };

  const handlePermanentWipe = async () => {
    if (wipeInput.trim().toUpperCase() !== "DELETE") return;
    setBusy(true);
    setWipeMessage(null);
    const report = await wipeAllUpdatableData();
    setShowWipeConfirm(false);
    setWipeInput("");
    setBusy(false);
    if (report.supabaseErrors.length > 0) {
      setWipeMessage(
        `Local site data cleared permanently. Supabase notice: ${report.supabaseErrors.join(" | ")}`
      );
    } else {
      setWipeMessage(
        "All updatable sections (Gallery, Announcements, Enquiries) have been permanently deleted from Supabase, localStorage, and the website."
      );
    }
    await loadAll();
  };

  const stats: {
    id: string;
    icon: IconName;
    value: string;
    label: string;
    note: string;
    accent: string;
  }[] = [
    {
      id: "enquiries",
      icon: "users",
      value: String(enquiries.length),
      label: t("admin.stats.enquiries"),
      note: source === "supabase" ? "Live from Supabase" : "Local cache",
      accent: "bg-fresh-100 text-fresh-700",
    },
    {
      id: "notices",
      icon: "megaphone",
      value: String(notices.length),
      label: t("admin.stats.notices"),
      note: source === "supabase" ? "Live from Supabase" : "Local cache",
      accent: "bg-sun-100 text-sun-700",
    },
    {
      id: "photos",
      icon: "camera",
      value: String(gallery.length),
      label: t("admin.stats.photos"),
      note: source === "supabase" ? "Live from Supabase" : "Local cache",
      accent: "bg-sage-100 text-sage-600",
    },
    {
      id: "programs",
      icon: "blocks",
      value: "7",
      label: t("admin.stats.programs"),
      note: "Playgroup to UKG",
      accent: "bg-forest/10 text-forest",
    },
  ];

  const inputClass =
    "w-full rounded-2xl border border-forest/15 bg-white px-3.5 py-2.5 text-sm font-medium text-ink focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/15";

  return (
    <AdminShell>
      {/* Welcome / header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="eyebrow">
            <FootstepsIcon
              variant="mono"
              size={13}
              color="var(--ls-fresh, #65A66F)"
            />
            {source === "supabase" ? "Supabase Connected" : "Admin Dashboard"}
          </span>
          <h1 className="mt-2 font-display text-2xl font-extrabold leading-tight text-forest sm:text-3xl">
            {t("admin.welcome")}
          </h1>
          <p className="mt-1 text-sm text-ink-soft">
            Manage announcements, gallery photos, and admission enquiries live.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <BrandButton size="sm" variant="primary" onClick={() => setShowNoticeForm((v) => !v)}>
            <Icon name="megaphone" size={16} />
            New Notice
          </BrandButton>
          <BrandButton size="sm" variant="outline" onClick={() => setShowGalleryForm((v) => !v)}>
            <Icon name="camera" size={16} />
            Add Photo
          </BrandButton>
        </div>
      </div>

      {/* Sync status / feedback banners */}
      {syncWarning ? (
        <div className="mt-4 rounded-2xl border border-sun-200 bg-sun-50 px-4 py-3 text-xs font-semibold text-sun-700">
          Supabase table check: {syncWarning}. Run <code className="rounded bg-white px-1.5 py-0.5 font-mono">supabase/schema.sql</code> in your Supabase SQL Editor to enable full cloud sync. Changes currently save locally in your browser.
        </div>
      ) : null}

      {wipeMessage ? (
        <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-forest/20 bg-sage-50 px-4 py-3 text-xs font-bold text-forest">
          <span>{wipeMessage}</span>
          <button
            type="button"
            onClick={() => setWipeMessage(null)}
            className="text-forest/70 hover:text-forest"
            aria-label="Dismiss"
          >
            <Icon name="close" size={16} />
          </button>
        </div>
      ) : null}

      {/* Inline Add Notice form */}
      {showNoticeForm ? (
        <BrandCard className="mt-6" tone="sage" padded>
          <form onSubmit={handleAddNotice} className="space-y-3">
            <h2 className="font-display text-lg font-extrabold text-forest">
              Publish Announcement
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                required
                placeholder="Announcement title"
                value={noticeTitle}
                onChange={(e) => setNoticeTitle(e.target.value)}
                className={inputClass}
              />
              <input
                type="text"
                placeholder="Date label (e.g. 20 Dec 2026)"
                value={noticeDate}
                onChange={(e) => setNoticeDate(e.target.value)}
                className={inputClass}
              />
            </div>
            <textarea
              required
              rows={2}
              placeholder="Write the announcement details..."
              value={noticeBody}
              onChange={(e) => setNoticeBody(e.target.value)}
              className={inputClass}
            />
            <div className="flex flex-wrap items-center gap-3">
              <select
                value={noticeCategory}
                onChange={(e) => setNoticeCategory(e.target.value as NoticeCategory)}
                className="rounded-2xl border border-forest/15 bg-white px-3.5 py-2 text-sm font-bold text-forest"
              >
                <option value="general">General</option>
                <option value="admission">Admission</option>
                <option value="event">Event</option>
                <option value="academic">Academic</option>
              </select>
              <label className="inline-flex items-center gap-2 text-xs font-bold text-forest">
                <input
                  type="checkbox"
                  checked={noticePinned}
                  onChange={(e) => setNoticePinned(e.target.checked)}
                  className="h-4 w-4 rounded border-forest/30 accent-forest"
                />
                Pin to top
              </label>
              <div className="ml-auto flex gap-2">
                <BrandButton size="sm" variant="ghost" onClick={() => setShowNoticeForm(false)}>
                  Cancel
                </BrandButton>
                <BrandButton size="sm" type="submit" disabled={busy}>
                  {busy ? "Saving..." : "Publish"}
                </BrandButton>
              </div>
            </div>
          </form>
        </BrandCard>
      ) : null}

      {/* Inline Add Gallery Photo form */}
      {showGalleryForm ? (
        <BrandCard className="mt-6" tone="cream" padded>
          <form onSubmit={handleAddGallery} className="space-y-3">
            <h2 className="font-display text-lg font-extrabold text-forest">
              Add Gallery Photo
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="url"
                required
                placeholder="Image URL (https://...)"
                value={gallerySrc}
                onChange={(e) => setGallerySrc(e.target.value)}
                className={inputClass}
              />
              <input
                type="text"
                required
                placeholder="Photo caption"
                value={galleryCaption}
                onChange={(e) => setGalleryCaption(e.target.value)}
                className={inputClass}
              />
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <select
                value={galleryCategory}
                onChange={(e) => setGalleryCategory(e.target.value as GalleryCategory)}
                className="rounded-2xl border border-forest/15 bg-white px-3.5 py-2 text-sm font-bold text-forest"
              >
                <option value="classrooms">Classrooms</option>
                <option value="play">Play</option>
                <option value="activities">Activities</option>
                <option value="events">Events</option>
              </select>
              <div className="ml-auto flex gap-2">
                <BrandButton size="sm" variant="ghost" onClick={() => setShowGalleryForm(false)}>
                  Cancel
                </BrandButton>
                <BrandButton size="sm" type="submit" disabled={busy}>
                  {busy ? "Saving..." : "Save Photo"}
                </BrandButton>
              </div>
            </div>
          </form>
        </BrandCard>
      ) : null}

      {/* Stat cards */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <BrandCard key={stat.id} hover padded={false} className="p-5">
            <div className="flex items-start justify-between gap-3">
              <span className={`grid h-11 w-11 place-items-center rounded-2xl ${stat.accent}`}>
                <Icon name={stat.icon} size={22} />
              </span>
              <span className="rounded-full border border-forest/10 bg-cream-100 px-2 py-0.5 text-[10px] font-bold text-ink-faint">
                {stat.note}
              </span>
            </div>
            <div className="mt-4">
              <p className="font-display text-2xl font-extrabold leading-none text-forest">
                {stat.value}
              </p>
              <p className="mt-1.5 text-xs font-bold uppercase tracking-wide text-ink-faint">
                {stat.label}
              </p>
            </div>
          </BrandCard>
        ))}
      </div>

      {/* Main grid */}
      <div className="mt-6 grid gap-6 xl:grid-cols-[1.45fr_1fr]">
        {/* Enquiries table */}
        <section id="enquiries" aria-labelledby="enquiries-heading" className="scroll-mt-24">
          <BrandCard padded={false} className="overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-forest/10 px-6 py-5">
              <div>
                <h2 id="enquiries-heading" className="font-display text-lg font-extrabold text-forest">
                  {t("admin.enquiries.title")}
                </h2>
                <p className="text-xs text-ink-faint">
                  Click a status badge to cycle New → Contacted → Enrolled.
                </p>
              </div>
            </div>

            {enquiries.length === 0 ? (
              <div className="px-6 py-10 text-center text-sm font-semibold text-ink-faint">
                No admission enquiries yet. New form submissions appear here automatically.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-forest/10 bg-cream-100/70 text-[10px] font-extrabold uppercase tracking-[0.14em] text-ink-faint">
                      <th className="px-6 py-3">Ref</th>
                      <th className="px-4 py-3">Parent / Phone</th>
                      <th className="px-4 py-3">Child</th>
                      <th className="px-4 py-3">Class</th>
                      <th className="px-6 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {enquiries.map((row) => (
                      <tr
                        key={row.reference}
                        className="border-b border-forest/10 last:border-0 hover:bg-cream-100/60"
                      >
                        <td className="px-6 py-3.5 font-mono text-xs font-bold text-ink-soft">
                          {row.reference}
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="block font-bold text-ink">{row.parent_name}</span>
                          <span className="block text-xs text-ink-faint">{row.phone}</span>
                        </td>
                        <td className="px-4 py-3.5 text-ink-soft">{row.child_name}</td>
                        <td className="px-4 py-3.5 text-ink-soft uppercase text-xs font-bold">
                          {row.age_class}
                        </td>
                        <td className="px-6 py-3.5">
                          <button
                            type="button"
                            onClick={() => handleCycleStatus(row)}
                            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide transition hover:opacity-80 ${statusStyle[row.status]}`}
                          >
                            {row.status}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </BrandCard>
        </section>

        {/* Notices panel */}
        <section id="notices" aria-labelledby="notices-heading" className="scroll-mt-24">
          <BrandCard padded={false} className="overflow-hidden">
            <div className="flex items-center justify-between gap-3 border-b border-forest/10 px-6 py-5">
              <div>
                <h2 id="notices-heading" className="font-display text-lg font-extrabold text-forest">
                  {t("admin.notices.title")}
                </h2>
                <p className="text-xs text-ink-faint">{notices.length} active notices</p>
              </div>
              <button
                type="button"
                onClick={() => setShowNoticeForm(true)}
                className="text-xs font-extrabold text-fresh-700 hover:text-forest"
              >
                + Add
              </button>
            </div>
            {notices.length === 0 ? (
              <div className="px-6 py-8 text-center text-sm font-semibold text-ink-faint">
                No announcements published.
              </div>
            ) : (
              <ul className="divide-y divide-forest/10">
                {notices.slice(0, 6).map((notice) => (
                  <li key={notice.id} className="flex items-start gap-3 px-6 py-4">
                    <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-sage-50 text-forest">
                      <Icon name={notice.icon || "megaphone"} size={16} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-ink">{notice.title_en}</p>
                      <p className="mt-0.5 text-[11px] font-semibold text-ink-faint">
                        {notice.date_label}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteNotice(notice.id)}
                      className="rounded-lg p-1.5 text-ink-faint transition hover:bg-sun-50 hover:text-forest"
                      aria-label={`Delete ${notice.title_en}`}
                      title="Delete notice"
                    >
                      <Icon name="close" size={15} />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </BrandCard>
        </section>
      </div>

      {/* Gallery preview */}
      <section id="gallery" aria-labelledby="gallery-heading" className="mt-6 scroll-mt-24">
        <BrandCard>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 id="gallery-heading" className="font-display text-lg font-extrabold text-forest">
                {t("admin.gallery.title")}
              </h2>
              <p className="text-xs text-ink-faint">{gallery.length} photos in gallery</p>
            </div>
            <BrandButton size="sm" variant="outline" onClick={() => setShowGalleryForm(true)}>
              + Add Photo
            </BrandButton>
          </div>
          {gallery.length === 0 ? (
            <div className="mt-5 rounded-2xl border border-dashed border-forest/15 bg-cream-100 py-8 text-center text-sm font-semibold text-ink-faint">
              Gallery is currently empty.
            </div>
          ) : (
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
              {gallery.map((item) => (
                <div
                  key={item.id}
                  className="group relative aspect-square overflow-hidden rounded-2xl border border-forest/10 bg-cream-200"
                >
                  <img
                    src={item.src}
                    alt={item.alt_en}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <button
                    type="button"
                    onClick={() => handleDeleteGallery(item.id)}
                    aria-label={`Delete ${item.caption_en}`}
                    className="absolute right-1.5 top-1.5 grid h-6 w-6 place-items-center rounded-full bg-forest/85 text-white opacity-0 transition group-hover:opacity-100"
                  >
                    <Icon name="close" size={12} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </BrandCard>
      </section>

      {/* Footer & Site-Wide Details Manager */}
      <FooterSiteManager />

      {/* One-Time Permanent Delete All (Danger Zone) */}
      <section aria-labelledby="wipe-heading" className="mt-6">
        <BrandCard tone="sun" className="border-sun-600/40">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="max-w-2xl">
              <h2 id="wipe-heading" className="font-display text-lg font-extrabold text-forest">
                One-Time Permanent Reset (Delete All Updatable Content)
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-ink-soft">
                Permanently deletes every item from <strong>Gallery</strong>,{" "}
                <strong>Announcements</strong>, and <strong>Admission Enquiries</strong> across{" "}
                <strong>Supabase</strong>, <strong>localStorage</strong>, and the public website.
                Static demo items will stay hidden until you add new content.
              </p>
            </div>
            {!showWipeConfirm ? (
              <button
                type="button"
                onClick={() => setShowWipeConfirm(true)}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-extrabold text-white shadow-soft transition hover:bg-forest-900"
              >
                <Icon name="close" size={16} />
                Delete All Data Permanently
              </button>
            ) : null}
          </div>

          {showWipeConfirm ? (
            <div className="mt-5 rounded-2xl border border-forest/20 bg-white p-4">
              <p className="text-xs font-extrabold text-forest">
                Type <span className="rounded bg-sun-100 px-1.5 py-0.5 font-mono">DELETE</span> to
                confirm permanent deletion everywhere:
              </p>
              <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
                <input
                  type="text"
                  value={wipeInput}
                  onChange={(e) => setWipeInput(e.target.value)}
                  placeholder="Type DELETE"
                  className="max-w-xs rounded-2xl border border-forest/20 bg-white px-4 py-2.5 text-sm font-bold text-forest focus:border-forest focus:outline-none"
                />
                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={wipeInput.trim().toUpperCase() !== "DELETE" || busy}
                    onClick={handlePermanentWipe}
                    className="rounded-full bg-forest px-5 py-2.5 text-sm font-extrabold text-white transition hover:bg-forest-900 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {busy ? "Deleting..." : "Confirm Permanent Delete"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowWipeConfirm(false);
                      setWipeInput("");
                    }}
                    className="rounded-full border border-forest/20 px-4 py-2.5 text-sm font-bold text-forest hover:bg-cream-200"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          ) : null}
        </BrandCard>
      </section>
    </AdminShell>
  );
}
