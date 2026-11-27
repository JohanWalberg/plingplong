"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";

/** Switches between /sv and /en. Styled for the dark page it sits on. */
export function LanguageSwitcher() {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations("common");

  return (
    <div role="group" aria-label={t("language")} className="flex overflow-hidden rounded-md border border-dark-3">
      {routing.locales.map((l) => {
        const active = l === locale;
        return (
          <button
            key={l}
            type="button"
            lang={l}
            aria-pressed={active}
            onClick={() => (active ? undefined : router.replace(pathname, { locale: l }))}
            className={`min-h-9 min-w-11 px-2.5 text-[12.5px] font-[650] uppercase tracking-wide ${active ? "bg-dark-text text-dark" : "text-dark-muted hover:text-dark-text"}`}
          >
            {l}
          </button>
        );
      })}
    </div>
  );
}
