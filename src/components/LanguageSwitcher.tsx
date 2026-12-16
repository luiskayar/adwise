"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

export default function LanguageSwitcher({ onSelect }: { onSelect?: () => void }) {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const switchTo = (next: string) => {
    if (next !== locale) {
      // Mantiene la misma página, cambia solo el idioma
      router.replace(pathname, { locale: next });
    }
    onSelect?.();
  };

  const flags: Record<string, string> = { es: "🇪🇸", en: "🇺🇸" };

  return (
    <div className="lang-switcher" role="group" aria-label="Idioma / Language">
      {routing.locales.map((l, i) => (
        <span key={l} className="lang-switcher-group">
          {i > 0 && <span className="lang-sep">|</span>}
          <button
            type="button"
            onClick={() => switchTo(l)}
            className={`lang-btn${l === locale ? " active" : ""}`}
            aria-current={l === locale ? "true" : undefined}
          >
            <span className="lang-flag" aria-hidden="true">
              {flags[l]}
            </span>
            {l.toUpperCase()}
          </button>
        </span>
      ))}
    </div>
  );
}
