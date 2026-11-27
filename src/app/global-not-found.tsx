import type { Metadata } from "next";
import { Nunito_Sans } from "next/font/google";
import "./globals.css";

const nunitoSans = Nunito_Sans({ subsets: ["latin", "latin-ext"], weight: ["400", "700", "800"], variable: "--font-nunito-sans", display: "swap" });

export const metadata: Metadata = { title: "Ingen hemma · plingplong", robots: { index: false } };

const COPY = {
  sv: { title: "Ingen hemma.", body: "Den här adressen finns inte. Dörren finns kvar.", home: "Gå till dörren", href: "/sv" },
  en: { title: "Nobody home.", body: "This address does not exist. The door still does.", home: "Go to the door", href: "/en" },
} as const;

/**
 * Served for URLs that match no route, with a real 404 status. It renders
 * outside the locale layout, so the locale is unknown: both languages are
 * shown, Swedish first, each marked with its own lang.
 */
export default function GlobalNotFound() {
  return (
    <html lang="sv" className={nunitoSans.variable}>
      <body>
        <main id="main" className="flex min-h-dvh flex-col items-center justify-center bg-navy px-6 py-16 text-center text-dark-text">
          <p className="font-serif text-[28px] leading-none text-white">
            pling<span className="text-accent">plong</span>
          </p>
          {(["sv", "en"] as const).map((l) => (
            <section key={l} lang={l} className="mt-10">
              <h1 className="font-serif text-[36px] leading-tight text-white">{COPY[l].title}</h1>
              <p className="mt-2 text-dark-muted">{COPY[l].body}</p>
              <p className="mt-4">
                <a href={COPY[l].href} className="font-[700] text-dark-accent underline hover:text-white">
                  {COPY[l].home}
                </a>
              </p>
            </section>
          ))}
        </main>
      </body>
    </html>
  );
}
