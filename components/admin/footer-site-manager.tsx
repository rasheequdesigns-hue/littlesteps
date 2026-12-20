"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Icon } from "@/components/icons";
import { BrandCard } from "@/components/brand/card";
import { BrandButton } from "@/components/brand/buttons";
import {
  defaultSiteSettings,
  fetchSiteSettings,
  saveSiteSettings,
  type SiteSettings,
} from "@/lib/site-settings";

export function FooterSiteManager() {
  const [form, setForm] = useState<SiteSettings>(defaultSiteSettings);
  const [source, setSource] = useState<string>("loading");
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ type: "ok" | "warn"; text: string } | null>(null);

  useEffect(() => {
    let active = true;
    fetchSiteSettings().then((res) => {
      if (active) {
        setForm(res.settings);
        setSource(res.source);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const updateField = <K extends keyof SiteSettings>(key: K, value: SiteSettings[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setStatus(null);
  };

  // Quick Links CRUD
  const addQuickLink = () => {
    setForm((prev) => ({
      ...prev,
      quickLinks: [...prev.quickLinks, { label: "", href: "/" }],
    }));
    setStatus(null);
  };

  const updateQuickLink = (index: number, field: "label" | "href", value: string) => {
    setForm((prev) => ({
      ...prev,
      quickLinks: prev.quickLinks.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      ),
    }));
    setStatus(null);
  };

  const removeQuickLink = (index: number) => {
    setForm((prev) => ({
      ...prev,
      quickLinks: prev.quickLinks.filter((_, i) => i !== index),
    }));
    setStatus(null);
  };

  // Office Hours CRUD
  const addHoursRow = () => {
    setForm((prev) => ({
      ...prev,
      hours: [...prev.hours, { label: "", value: "" }],
    }));
    setStatus(null);
  };

  const updateHoursRow = (index: number, field: "label" | "value", value: string) => {
    setForm((prev) => ({
      ...prev,
      hours: prev.hours.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      ),
    }));
    setStatus(null);
  };

  const removeHoursRow = (index: number) => {
    setForm((prev) => ({
      ...prev,
      hours: prev.hours.filter((_, i) => i !== index),
    }));
    setStatus(null);
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setStatus(null);

    const cleaned: SiteSettings = {
      ...form,
      quickLinks: form.quickLinks.filter((l) => l.label.trim() && l.href.trim()),
      hours: form.hours.filter((h) => h.label.trim() || h.value.trim()),
    };

    const res = await saveSiteSettings(cleaned);
    setForm(res.settings);
    setSaving(false);

    if (res.error) {
      setStatus({
        type: "warn",
        text: `Saved locally & applied live. Supabase notice: ${res.error}. Run supabase/schema.sql in Supabase SQL Editor to sync across devices.`,
      });
    } else {
      setSource("supabase");
      setStatus({
        type: "ok",
        text: "Footer & site-wide details saved to Supabase and updated everywhere on the website!",
      });
    }
  };

  const handleReset = async () => {
    setSaving(true);
    const res = await saveSiteSettings(defaultSiteSettings);
    setForm(res.settings);
    setSaving(false);
    setStatus({
      type: "ok",
      text: "Restored default footer & site-wide details.",
    });
  };

  const inputClass =
    "w-full rounded-2xl border border-forest/15 bg-white px-3.5 py-2.5 text-sm font-medium text-ink focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/15";
  const labelClass =
    "mb-1 block text-[11px] font-extrabold uppercase tracking-wide text-ink-faint";

  return (
    <section id="site-settings" aria-labelledby="site-settings-heading" className="mt-6 scroll-mt-24">
      <BrandCard>
        <form onSubmit={handleSave} className="space-y-6">
          <div className="flex flex-col justify-between gap-3 border-b border-forest/10 pb-4 sm:flex-row sm:items-center">
            <div>
              <h2
                id="site-settings-heading"
                className="font-display text-lg font-extrabold text-forest"
              >
                Footer & Site-Wide Details Manager
              </h2>
              <p className="text-xs text-ink-faint">
                Edit, add, or remove contact info, address, quick links, office hours, mentorship,
                and footer text. Changes update the Footer, Contact page, WhatsApp button, and
                site-wide links immediately. ({source === "supabase" ? "Supabase live" : "Local/Default"})
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <BrandButton size="sm" variant="ghost" onClick={handleReset} disabled={saving}>
                Reset Defaults
              </BrandButton>
              <BrandButton size="sm" type="submit" disabled={saving}>
                {saving ? "Saving..." : "Save Changes"}
              </BrandButton>
            </div>
          </div>

          {status ? (
            <div
              className={`rounded-2xl border px-4 py-3 text-xs font-bold ${
                status.type === "ok"
                  ? "border-forest/20 bg-sage-50 text-forest"
                  : "border-sun-200 bg-sun-50 text-sun-700"
              }`}
            >
              {status.text}
            </div>
          ) : null}

          {/* 1. Brand & Contact */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className={labelClass}>School / Brand Name</label>
              <input
                type="text"
                value={form.brandFullName}
                onChange={(e) => updateField("brandFullName", e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Tagline</label>
              <input
                type="text"
                value={form.tagline}
                onChange={(e) => updateField("tagline", e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Official Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => updateField("email", e.target.value)}
                className={inputClass}
                placeholder="Leave blank to hide"
              />
            </div>
            <div>
              <label className={labelClass}>Phone Number</label>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => updateField("phone", e.target.value)}
                className={inputClass}
                placeholder="+91 ... (blank to hide)"
              />
            </div>
            <div>
              <label className={labelClass}>WhatsApp Number (digits only)</label>
              <input
                type="text"
                value={form.whatsappNumber}
                onChange={(e) => updateField("whatsappNumber", e.target.value)}
                className={inputClass}
                placeholder="919876543210 (blank to hide)"
              />
            </div>
            <div>
              <label className={labelClass}>WhatsApp Default Message</label>
              <input
                type="text"
                value={form.whatsappPretext}
                onChange={(e) => updateField("whatsappPretext", e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          {/* 2. Address & Map */}
          <div className="border-t border-forest/10 pt-5">
            <h3 className="mb-3 font-display text-sm font-extrabold text-forest">
              Address & Location Map
            </h3>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <div>
                <label className={labelClass}>Address Line 1</label>
                <input
                  type="text"
                  value={form.addressLine1}
                  onChange={(e) => updateField("addressLine1", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Address Line 2</label>
                <input
                  type="text"
                  value={form.addressLine2}
                  onChange={(e) => updateField("addressLine2", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Address Line 3</label>
                <input
                  type="text"
                  value={form.addressLine3}
                  onChange={(e) => updateField("addressLine3", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Map Card Title</label>
                <input
                  type="text"
                  value={form.mapPlaceholderTitle}
                  onChange={(e) => updateField("mapPlaceholderTitle", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Map Card Note</label>
                <input
                  type="text"
                  value={form.mapNote}
                  onChange={(e) => updateField("mapNote", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Location / Google Maps Link or Embed</label>
                <input
                  type="text"
                  value={form.mapUrl}
                  onChange={(e) => updateField("mapUrl", e.target.value)}
                  className={inputClass}
                  placeholder="Google Maps link, embed URL, or <iframe>"
                />
              </div>
            </div>
          </div>

          {/* 3. Quick Links (Add / Edit / Remove) */}
          <div className="border-t border-forest/10 pt-5">
            <div className="mb-3 flex items-center justify-between gap-2">
              <h3 className="font-display text-sm font-extrabold text-forest">
                Footer Quick Links ({form.quickLinks.length})
              </h3>
              <button
                type="button"
                onClick={addQuickLink}
                className="text-xs font-extrabold text-fresh-700 hover:text-forest"
              >
                + Add Link
              </button>
            </div>
            <div className="space-y-2">
              {form.quickLinks.map((link, idx) => (
                <div key={idx} className="flex flex-col gap-2 sm:flex-row sm:items-center">
                  <input
                    type="text"
                    placeholder="Link label (e.g. Admissions)"
                    value={link.label}
                    onChange={(e) => updateQuickLink(idx, "label", e.target.value)}
                    className={inputClass}
                  />
                  <input
                    type="text"
                    placeholder="Path or URL (e.g. /admissions)"
                    value={link.href}
                    onChange={(e) => updateQuickLink(idx, "href", e.target.value)}
                    className={inputClass}
                  />
                  <button
                    type="button"
                    onClick={() => removeQuickLink(idx)}
                    aria-label="Remove link"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-forest/15 text-ink-faint transition hover:bg-sun-50 hover:text-forest"
                  >
                    <Icon name="close" size={16} />
                  </button>
                </div>
              ))}
              {form.quickLinks.length === 0 ? (
                <p className="text-xs text-ink-faint">No quick links. Click “+ Add Link” to add one.</p>
              ) : null}
            </div>
          </div>

          {/* 4. Office Hours (Add / Edit / Remove) */}
          <div className="border-t border-forest/10 pt-5">
            <div className="mb-3 flex items-center justify-between gap-2">
              <h3 className="font-display text-sm font-extrabold text-forest">
                Office & School Hours ({form.hours.length})
              </h3>
              <button
                type="button"
                onClick={addHoursRow}
                className="text-xs font-extrabold text-fresh-700 hover:text-forest"
              >
                + Add Hours Row
              </button>
            </div>
            <div className="space-y-2">
              {form.hours.map((row, idx) => (
                <div key={idx} className="flex flex-col gap-2 sm:flex-row sm:items-center">
                  <input
                    type="text"
                    placeholder="Day(s) (e.g. Mon – Fri)"
                    value={row.label}
                    onChange={(e) => updateHoursRow(idx, "label", e.target.value)}
                    className={inputClass}
                  />
                  <input
                    type="text"
                    placeholder="Time (e.g. 8:30 AM – 1:00 PM)"
                    value={row.value}
                    onChange={(e) => updateHoursRow(idx, "value", e.target.value)}
                    className={inputClass}
                  />
                  <button
                    type="button"
                    onClick={() => removeHoursRow(idx)}
                    aria-label="Remove hours row"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-forest/15 text-ink-faint transition hover:bg-sun-50 hover:text-forest"
                  >
                    <Icon name="close" size={16} />
                  </button>
                </div>
              ))}
              {form.hours.length === 0 ? (
                <p className="text-xs text-ink-faint">No hours listed. Click “+ Add Hours Row” to add one.</p>
              ) : null}
            </div>
          </div>

          {/* 5. Attribution & Copyright */}
          <div className="border-t border-forest/10 pt-5">
            <h3 className="mb-3 font-display text-sm font-extrabold text-forest">
              Mentorship & Footer Bottom Text
            </h3>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className={labelClass}>Mentorship Heading</label>
                <input
                  type="text"
                  value={form.mentorshipTitle}
                  onChange={(e) => updateField("mentorshipTitle", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Copyright Suffix</label>
                <input
                  type="text"
                  value={form.copyrightText}
                  onChange={(e) => updateField("copyrightText", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div className="md:col-span-2">
                <label className={labelClass}>Mentorship Description</label>
                <textarea
                  rows={2}
                  value={form.mentorshipBody}
                  onChange={(e) => updateField("mentorshipBody", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div className="md:col-span-2">
                <label className={labelClass}>Bottom Right Credit / Note</label>
                <input
                  type="text"
                  value={form.builtNote}
                  onChange={(e) => updateField("builtNote", e.target.value)}
                  className={inputClass}
                  placeholder="SKSSF Puliyattukulam Unit · Malappuram, Kerala"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end border-t border-forest/10 pt-4">
            <BrandButton size="sm" type="submit" disabled={saving}>
              {saving ? "Saving..." : "Save Footer & Site Details"}
            </BrandButton>
          </div>
        </form>
      </BrandCard>
    </section>
  );
}
