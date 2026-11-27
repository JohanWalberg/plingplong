import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";
import { SITE_URL } from "./site";

export { SITE_HOST, SITE_URL } from "./site";

/** Canonical + hreflang alternates for the one page there is, per locale. */
export function homeAlternates(locale: Locale): NonNullable<Metadata["alternates"]> {
  const url = (l: Locale) => `${SITE_URL}/${l}`;
  const languages: Record<string, string> = {};
  for (const l of routing.locales) languages[l] = url(l);
  languages["x-default"] = url(routing.defaultLocale);
  return { canonical: url(locale), languages };
}
