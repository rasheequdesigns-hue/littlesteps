"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "@/components/icons";
import { useI18n } from "@/components/language-provider";
import { useSiteSettings } from "@/components/site-settings-provider";
import { Reveal } from "@/components/reveal";
import { createEnquiry } from "@/lib/data-store";
import { ENQUIRY_ENDPOINT } from "@/lib/site";
import { buildWhatsappUrl } from "@/lib/site-settings";
import {
  PlaceholderChip,
  SectionHeading,
  buttonAccent,
  buttonGhost,
} from "@/components/ui";

type FieldName = "parentName" | "childName" | "ageClass" | "phone" | "callback";

interface FormState {
  parentName: string;
  childName: string;
  ageClass: string;
  phone: string;
  callback: string;
  message: string;
  consent: boolean;
}

const emptyForm: FormState = {
  parentName: "",
  childName: "",
  ageClass: "",
  phone: "",
  callback: "",
  message: "",
  consent: false,
};

const ageKeys = ["playgroup", "nursery", "lkg", "ukg", "unsure"] as const;
const callbackKeys = ["morning", "afternoon", "evening", "anytime"] as const;

/** Generate a human-readable enquiry reference, e.g. LS-2026-4821. */
function makeReference(): string {
  const year = new Date().getFullYear();
  const serial = Math.floor(1000 + Math.random() * 9000);
  return `LS-${year}-${serial}`;
}

export function AdmissionsForm() {
  const { t } = useI18n();
  const { settings } = useSiteSettings();
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<FieldName | "consent", string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [reference, setReference] = useState("");

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = () => {
    const next: Partial<Record<FieldName | "consent", string>> = {};
    if (!form.parentName.trim()) next.parentName = t("admissions.errors.parentName");
    if (!form.childName.trim()) next.childName = t("admissions.errors.childName");
    if (!form.ageClass) next.ageClass = t("admissions.errors.ageClass");
    if (!/^\d{10}$/.test(form.phone.replace(/\D/g, ""))) next.phone = t("admissions.errors.phone");
    if (!form.callback) next.callback = t("admissions.errors.callback");
    if (!form.consent) next.consent = t("admissions.errors.consent");
    return next;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) {
      // Move focus to the first invalid control for screen-reader users.
      const first = document.querySelector<HTMLElement>("[aria-invalid='true']");
      first?.focus();
      return;
    }

    setStatus("submitting");
    const ref = makeReference();

    /*
     * ------------------------------------------------------------------
     * Backend integration point
     * ------------------------------------------------------------------
     * The payload below is deliberately framework-agnostic. Wire it to:
     *   - Supabase  : insert into `admission_enquiries` via an Edge Function
     *   - Formspree : POST JSON to https://formspree.io/f/<your-id>
     *   - Custom API: POST JSON to your own REST endpoint
     * Set NEXT_PUBLIC_ENQUIRY_ENDPOINT in .env.local to enable sending.
     * When it is empty the form runs in demo mode.
     */
    const payload = {
      reference: ref,
      parentName: form.parentName.trim(),
      childName: form.childName.trim(),
      ageClass: form.ageClass,
      phone: form.phone.replace(/\D/g, ""),
      callback: form.callback,
      message: form.message.trim(),
      consent: form.consent,
      submittedAt: new Date().toISOString(),
      source: "website-admissions-form",
    };

    try {
      // Save directly to Supabase (with automatic localStorage backup)
      await createEnquiry({
        reference: ref,
        parent_name: payload.parentName,
        child_name: payload.childName,
        age_class: payload.ageClass,
        phone: payload.phone,
        callback_time: payload.callback,
        message: payload.message,
        consent: payload.consent,
      });

      if (ENQUIRY_ENDPOINT) {
        const response = await fetch(ENQUIRY_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload),
        });
        if (!response.ok) throw new Error(`Request failed: ${response.status}`);
      }
      setReference(ref);
      setStatus("success");
    } catch {
      setStatus("error");
      setErrors({ parentName: t("admissions.errors.generic") });
    }
  };

  const reset = () => {
    setForm(emptyForm);
    setErrors({});
    setStatus("idle");
    setReference("");
  };

  const inputClass = (invalid?: string) =>
    `w-full rounded-2xl border bg-white/90 px-4 py-3 text-sm font-semibold text-ink placeholder:font-normal placeholder:text-ink-faint/70 transition focus:border-leaf-600 focus:outline-none focus:ring-4 focus:ring-leaf-100 ${
      invalid ? "border-red-400 ring-2 ring-red-100" : "border-forest/15 hover:border-forest/25"
    }`;

  const errorText = (key: string, id: string) =>
    errors[key as FieldName] ? (
      <p id={id} role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-bold text-red-600">
        <Icon name="shield" size={13} />
        {errors[key as FieldName]}
      </p>
    ) : null;

  return (
    <section
      id="admissions"
      aria-labelledby="admissions-title"
      className="relative scroll-mt-24 py-16 sm:py-20 lg:py-24"
    >
      <div className="section-shell">
        <SectionHeading
          id="admissions-title"
          eyebrow={t("admissions.eyebrow")}
          title={t("admissions.title")}
          subtitle={t("admissions.subtitle")}
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
          {/* ------------------------------------------------ Side info panel */}
          <Reveal className="flex flex-col gap-4">
            <div className="rounded-[28px] bg-forest p-6 text-white shadow-card sm:p-7">
              <h3 className="font-display text-xl font-extrabold">
                {t("admissions.formTitle")}
              </h3>
              <ul className="mt-5 flex flex-col gap-4">
                {[
                  { icon: "phone", text: t("hero.trustBadgeTitle") },
                  { icon: "users", text: t("about.stewardshipTitle") },
                  { icon: "shield", text: t("about.safetyTitle") },
                ].map((row) => (
                  <li key={row.icon} className="flex items-start gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/[0.12] text-sun-200">
                      <Icon name={row.icon} size={18} />
                    </span>
                    <span className="pt-1 text-sm font-semibold leading-snug text-white/90">
                      {row.text}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-col gap-3 border-t border-white/15 pt-6">
                <a
                  href={buildWhatsappUrl(settings.whatsappNumber, settings.whatsappPretext)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${buttonAccent} w-full`}
                >
                  <Icon name="whatsapp" size={18} />
                  {t("footer.whatsappCta")}
                </a>
                <p className="text-[11px] leading-relaxed text-white/70">
                  {t("admissions.privacy")}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-[24px] border border-sun-200 bg-sun-50 p-5">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white text-sun-700 shadow-soft">
                <Icon name="clock" size={18} />
              </span>
              <div>
                <p className="text-xs font-extrabold text-forest">
                  {t("footer.hoursTitle")}: {t("footer.hours1Value")}
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-ink-soft">
                  {t("admissions.success.callNote")}
                </p>
              </div>
            </div>
          </Reveal>

          {/* ------------------------------------------------------- The form */}
          <Reveal delay={80}>
            <div className="rounded-[28px] border border-forest/10 bg-white/85 p-6 shadow-card backdrop-blur sm:p-8">
              {status === "success" ? (
                /* ------------------------------------------ Instant confirmation */
                <div
                  role="status"
                  aria-live="polite"
                  className="animate-fade-up flex flex-col items-start"
                >
                  <span className="grid h-16 w-16 place-items-center rounded-3xl bg-leaf-100 text-leaf-800">
                    <Icon name="check" size={32} />
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-extrabold text-forest">
                    {t("admissions.success.title")}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    {t("admissions.success.body")}
                  </p>

                  <div className="mt-6 w-full rounded-3xl border border-forest/10 bg-cream-100 p-5">
                    <div className="flex items-center justify-between gap-3 border-b border-forest/10 pb-3">
                      <span className="text-[11px] font-extrabold uppercase tracking-wide text-ink-faint">
                        {t("admissions.success.refLabel")}
                      </span>
                      <span className="font-display text-lg font-extrabold text-forest">
                        {reference}
                      </span>
                    </div>
                    <dl className="mt-3 grid gap-2 sm:grid-cols-2">
                      {[
                        [t("admissions.parentName"), form.parentName],
                        [t("admissions.childName"), form.childName],
                        [t("admissions.ageClass"), t(`admissions.ageOptions.${form.ageClass}`)],
                        [t("admissions.callback"), t(`admissions.callbackOptions.${form.callback}`)],
                      ].map(([label, value]) => (
                        <div key={label} className="flex flex-col">
                          <dt className="text-[10px] font-extrabold uppercase tracking-wide text-ink-faint">
                            {label}
                          </dt>
                          <dd className="text-sm font-bold text-forest">{value || "-"}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <div className="mt-6 flex w-full flex-col gap-3 sm:flex-row">
                    <a
                      href={buildWhatsappUrl(
                        settings.whatsappNumber,
                        `${t("footer.whatsappPretext")} (${t("admissions.success.refLabel")}: ${reference})`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${buttonAccent} w-full sm:w-auto`}
                    >
                      <Icon name="whatsapp" size={18} />
                      {t("admissions.success.whatsapp")}
                    </a>
                    <button type="button" onClick={reset} className={`${buttonGhost} w-full sm:w-auto`}>
                      {t("admissions.success.another")}
                    </button>
                  </div>
                </div>
              ) : (
                /* ------------------------------------------------------- Input form */
                <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                  {status === "error" ? (
                    <p
                      role="alert"
                      className="flex items-center gap-2 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-bold text-red-700"
                    >
                      <Icon name="shield" size={15} />
                      {t("admissions.errors.generic")}
                    </p>
                  ) : null}

                  <div className="grid gap-5 sm:grid-cols-2">
                    {/* Parent name */}
                    <div>
                      <label htmlFor="parentName" className="mb-1.5 block text-xs font-extrabold text-forest">
                        {t("admissions.parentName")} <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="parentName"
                        name="parentName"
                        type="text"
                        autoComplete="name"
                        value={form.parentName}
                        onChange={(e) => update("parentName", e.target.value)}
                        placeholder={t("admissions.parentNamePlaceholder")}
                        aria-required="true"
                        aria-invalid={Boolean(errors.parentName)}
                        aria-describedby={errors.parentName ? "err-parentName" : undefined}
                        className={inputClass(errors.parentName)}
                      />
                      {errorText("parentName", "err-parentName")}
                    </div>

                    {/* Child name */}
                    <div>
                      <label htmlFor="childName" className="mb-1.5 block text-xs font-extrabold text-forest">
                        {t("admissions.childName")} <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="childName"
                        name="childName"
                        type="text"
                        value={form.childName}
                        onChange={(e) => update("childName", e.target.value)}
                        placeholder={t("admissions.childNamePlaceholder")}
                        aria-required="true"
                        aria-invalid={Boolean(errors.childName)}
                        aria-describedby={errors.childName ? "err-childName" : undefined}
                        className={inputClass(errors.childName)}
                      />
                      {errorText("childName", "err-childName")}
                    </div>

                    {/* Class */}
                    <div>
                      <label htmlFor="ageClass" className="mb-1.5 block text-xs font-extrabold text-forest">
                        {t("admissions.ageClass")} <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <select
                          id="ageClass"
                          name="ageClass"
                          value={form.ageClass}
                          onChange={(e) => update("ageClass", e.target.value)}
                          aria-required="true"
                          aria-invalid={Boolean(errors.ageClass)}
                          aria-describedby={errors.ageClass ? "err-ageClass" : undefined}
                          className={`${inputClass(errors.ageClass)} appearance-none pr-11 ${
                            form.ageClass ? "" : "text-ink-faint"
                          }`}
                        >
                          <option value="">{t("admissions.ageClassPlaceholder")}</option>
                          {ageKeys.map((key) => (
                            <option key={key} value={key}>
                              {t(`admissions.ageOptions.${key}`)}
                            </option>
                          ))}
                        </select>
                        <Icon
                          name="chevronDown"
                          size={18}
                          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-ink-faint"
                        />
                      </div>
                      {errorText("ageClass", "err-ageClass")}
                    </div>

                    {/* Phone */}
                    <div>
                      <label htmlFor="phone" className="mb-1.5 block text-xs font-extrabold text-forest">
                        {t("admissions.phone")} <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel"
                        maxLength={10}
                        value={form.phone}
                        onChange={(e) => update("phone", e.target.value.replace(/\D/g, "").slice(0, 10))}
                        placeholder={t("admissions.phonePlaceholder")}
                        aria-required="true"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? "err-phone" : undefined}
                        className={inputClass(errors.phone)}
                      />
                      {errorText("phone", "err-phone")}
                    </div>

                    {/* Callback */}
                    <div className="sm:col-span-2">
                      <label htmlFor="callback" className="mb-1.5 block text-xs font-extrabold text-forest">
                        {t("admissions.callback")} <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <select
                          id="callback"
                          name="callback"
                          value={form.callback}
                          onChange={(e) => update("callback", e.target.value)}
                          aria-required="true"
                          aria-invalid={Boolean(errors.callback)}
                          aria-describedby={errors.callback ? "err-callback" : undefined}
                          className={`${inputClass(errors.callback)} appearance-none pr-11 ${
                            form.callback ? "" : "text-ink-faint"
                          }`}
                        >
                          <option value="">{t("admissions.callbackPlaceholder")}</option>
                          {callbackKeys.map((key) => (
                            <option key={key} value={key}>
                              {t(`admissions.callbackOptions.${key}`)}
                            </option>
                          ))}
                        </select>
                        <Icon
                          name="chevronDown"
                          size={18}
                          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-ink-faint"
                        />
                      </div>
                      {errorText("callback", "err-callback")}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="mb-1.5 block text-xs font-extrabold text-forest">
                      {t("admissions.message")}{" "}
                      <span className="font-semibold text-ink-faint">({t("common.optional")})</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      value={form.message}
                      onChange={(e) => update("message", e.target.value)}
                      placeholder={t("admissions.messagePlaceholder")}
                      className={`${inputClass()} resize-none`}
                    />
                  </div>

                  {/* Consent */}
                  <div>
                    <label
                      htmlFor="consent"
                      className="flex cursor-pointer items-start gap-3 rounded-2xl border border-forest/10 bg-cream-100 p-4 transition hover:border-forest/25"
                    >
                      <input
                        id="consent"
                        name="consent"
                        type="checkbox"
                        checked={form.consent}
                        onChange={(e) => update("consent", e.target.checked)}
                        aria-required="true"
                        aria-invalid={Boolean(errors.consent)}
                        aria-describedby={errors.consent ? "err-consent" : undefined}
                        className="mt-0.5 h-5 w-5 shrink-0 rounded-md border-forest/30 text-leaf-600 accent-leaf-600 focus:ring-leaf-200"
                      />
                      <span className="text-xs font-semibold leading-relaxed text-ink-soft">
                        {t("admissions.consent")}
                      </span>
                    </label>
                    {errorText("consent", "err-consent")}
                  </div>

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className={`${buttonAccent} w-full disabled:cursor-not-allowed disabled:opacity-70`}
                  >
                    {status === "submitting" ? (
                      <>
                        <span
                          aria-hidden="true"
                          className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
                        />
                        {t("admissions.submitting")}
                      </>
                    ) : (
                      <>
                        {t("admissions.submit")}
                        <Icon name="arrowRight" size={17} />
                      </>
                    )}
                  </button>

                  <p className="flex items-start gap-2 text-[11px] leading-relaxed text-ink-faint">
                    <Icon name="shield" size={14} className="mt-0.5 shrink-0 text-leaf-600" />
                    {t("admissions.privacy")}
                  </p>

                  {!ENQUIRY_ENDPOINT ? (
                    <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-dashed border-sun-600/50 bg-sun-50 px-4 py-3">
                      <PlaceholderChip label="Demo" />
                      <p className="text-[11px] font-semibold leading-relaxed text-sun-700">
                        {t("admissions.demoNote")}
                      </p>
                    </div>
                  ) : null}
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
