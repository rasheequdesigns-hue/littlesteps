"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/icons";
import { useI18n } from "@/components/language-provider";
import { LanguageToggle } from "@/components/language-toggle";
import { LittleStepsLogo } from "@/components/brand/logo";
import { BrandCard } from "@/components/brand/card";
import { BrandButton } from "@/components/brand/buttons";
import { OrganicShape } from "@/components/brand/organic";
import { FootstepsIcon, FootstepsPattern } from "@/components/brand/footsteps";

/**
 * ============================================================================
 * Little Steps - Admin sign-in
 * ============================================================================
 * A calm, branded entry point to the dashboard. Same cream canvas, footsteps
 * motif and organic shapes as the public site, arranged around a single
 * focused sign-in card.
 * ============================================================================
 */

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function AdminLoginPage() {
  const { t } = useI18n();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {}
  );
  const [loading, setLoading] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: { email?: string; password?: string } = {};
    if (!emailPattern.test(email)) next.email = t("admin.login.errors.email");
    if (password.length < 6) next.password = t("admin.login.errors.password");
    setErrors(next);
    if (next.email || next.password) return;

    // Demo flow: hand off to the dashboard. Replace with a real auth call
    // (e.g. Supabase Auth) once the backend is connected.
    setLoading(true);
    window.setTimeout(() => router.push("/admin"), 700);
  }

  const fieldClass =
    "w-full rounded-2xl border bg-white px-4 py-3 text-sm font-semibold text-ink placeholder:text-ink-faint/70 transition focus:border-fresh-500 focus:outline-none focus:ring-2 focus:ring-fresh-500/30";

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-16">
      {/* Brand decoration */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <FootstepsPattern
          color="#244C38"
          opacity={0.05}
          size={96}
          className="absolute inset-0 h-full w-full"
        />
        <OrganicShape
          shape="blob"
          fill="var(--ls-sage, #A8C5A0)"
          opacity={0.28}
          className="absolute -left-24 top-8 h-80 w-80 animate-blob"
        />
        <OrganicShape
          shape="leaf"
          fill="var(--ls-fresh, #65A66F)"
          opacity={0.16}
          className="absolute -right-20 bottom-0 h-80 w-80"
          flip
        />
        <OrganicShape
          shape="drop"
          fill="var(--ls-sunshine, #FFD76A)"
          opacity={0.28}
          className="absolute right-1/3 top-6 h-16 w-16"
        />
      </div>

      {/* Top bar */}
      <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <a
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-forest/15 bg-white/70 px-3.5 py-2 text-xs font-bold text-forest backdrop-blur transition hover:bg-white"
        >
          <Icon name="arrowRight" size={15} className="rotate-180" />
          {t("admin.login.backToSite")}
        </a>
        <LanguageToggle compact />
      </div>

      <div className="relative w-full max-w-md">
        <div className="flex justify-center">
          <LittleStepsLogo variant="stacked" size="lg" showTagline />
        </div>

        <BrandCard className="mt-7" padded>
          <span className="eyebrow">
            <FootstepsIcon
              variant="mono"
              size={14}
              color="var(--ls-fresh, #65A66F)"
            />
            {t("admin.login.eyebrow")}
          </span>
          <h1 className="mt-4 font-display text-2xl font-extrabold leading-tight text-forest">
            {t("admin.login.title")}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            {t("admin.login.subtitle")}
          </p>

          <form onSubmit={onSubmit} noValidate className="mt-6 space-y-4">
            {/* Email */}
            <div>
              <label
                htmlFor="admin-email"
                className="mb-1.5 block text-xs font-extrabold uppercase tracking-wide text-forest"
              >
                {t("admin.login.email")}
              </label>
              <input
                id="admin-email"
                type="email"
                name="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t("admin.login.emailPlaceholder")}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "admin-email-error" : undefined}
                className={`${fieldClass} ${
                  errors.email
                    ? "border-peach-400 focus:border-peach-400 focus:ring-peach-400/30"
                    : "border-forest/15"
                }`}
              />
              {errors.email ? (
                <p
                  id="admin-email-error"
                  className="mt-1.5 text-xs font-semibold text-peach-600"
                >
                  {errors.email}
                </p>
              ) : null}
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="admin-password"
                className="mb-1.5 block text-xs font-extrabold uppercase tracking-wide text-forest"
              >
                {t("admin.login.password")}
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={t("admin.login.passwordPlaceholder")}
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={
                    errors.password ? "admin-password-error" : undefined
                  }
                  className={`${fieldClass} pr-12 ${
                    errors.password
                      ? "border-peach-400 focus:border-peach-400 focus:ring-peach-400/30"
                      : "border-forest/15"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={
                    showPassword
                      ? t("admin.login.hidePassword")
                      : t("admin.login.showPassword")
                  }
                  aria-pressed={showPassword}
                  className="absolute inset-y-0 right-1.5 my-auto h-9 rounded-xl px-3 text-xs font-extrabold text-forest transition hover:bg-forest/5"
                >
                  {showPassword ? t("admin.login.hide") : t("admin.login.show")}
                </button>
              </div>
              {errors.password ? (
                <p
                  id="admin-password-error"
                  className="mt-1.5 text-xs font-semibold text-peach-600"
                >
                  {errors.password}
                </p>
              ) : null}
            </div>

            <BrandButton
              type="submit"
              variant="primary"
              size="md"
              className="w-full"
              disabled={loading}
            >
              {loading ? t("admin.login.signingIn") : t("admin.login.signIn")}
              <Icon name="arrowRight" size={16} />
            </BrandButton>
          </form>

          {/* Honest note: the front-end prototype has no backend yet. */}
          <p className="mt-5 flex items-start gap-2 rounded-2xl border border-dashed border-sun-600/50 bg-sun-50 px-3.5 py-3 text-[11px] font-semibold leading-relaxed text-sun-700">
            <span
              aria-hidden="true"
              className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sun-500"
            />
            {t("admin.login.demoNote")}
          </p>
        </BrandCard>

        <p className="mt-5 flex items-center justify-center gap-2 text-center text-[11px] font-semibold text-ink-faint">
          <Icon name="shield" size={14} className="text-fresh-600" />
          {t("admin.login.secureNote")}
        </p>
      </div>
    </main>
  );
}
