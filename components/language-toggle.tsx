"use client";

import { useI18n } from "@/components/language-provider";
import { LANGS } from "@/lib/i18n";

/**
 * ============================================================================
 * Little Steps - LanguageToggle
 * ============================================================================
 * The shared English / Malayalam switch. Used by the public site header and the
 * admin dashboard so the bilingual behaviour is identical everywhere.
 * ============================================================================
 */

export function LanguageToggle({
  compact = false,
  className = "",
}: {
  compact?: boolean;
  className?: string;
}) {
  const { lang, setLang, t } = useI18n();

  return (
    <div
      role="group"
      aria-label={t("a11y.languageToggle")}
      className={`inline-flex items-center rounded-full border border-forest/15 bg-white/70 p-0.5 backdrop-blur ${className}`}
    >
      {LANGS.map((option) => {
        const active = option.code === lang;
        return (
          <button
            key={option.code}
            type="button"
            onClick={() => setLang(option.code)}
            aria-pressed={active}
            lang={option.code}
            className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-extrabold transition ${
              active
                ? "bg-forest text-white shadow-soft"
                : "text-forest/70 hover:bg-forest/5 hover:text-forest"
            }`}
          >
            {compact ? option.short : option.label}
          </button>
        );
      })}
    </div>
  );
}
