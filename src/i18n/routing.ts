import { defineRouting } from "next-intl/routing";

export const locales = ["sv", "en"] as const;
export type Locale = (typeof locales)[number];

/** The site is one page per language: /sv and /en. */
export const pathnames = {
  "/": "/",
} as const;

export const routing = defineRouting({
  // Secure in production; Chrome accepts Secure cookies on http://localhost in development.
  localeCookie: { secure: process.env.NODE_ENV === "production" },
  locales,
  defaultLocale: "sv",
  localePrefix: "always",
  pathnames,
});
