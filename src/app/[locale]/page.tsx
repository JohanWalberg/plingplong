import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { resolveLocale } from "@/lib/locale";
import { homeAlternates } from "@/lib/seo";
import { Door } from "@/components/door/door";
import { LanguageSwitcher } from "@/components/site/language-switcher";

/** The whole site: a door, a doorbell, and whoever opens. */
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return { alternates: homeAlternates(locale) };
}

export default async function DoorPage({ params }: { params: Promise<{ locale: string }> }) {
  await resolveLocale(params);
  const t = await getTranslations("door");

  return (
    <div className="flex min-h-dvh flex-col bg-navy text-dark-text">
      <main id="main" className="flex flex-1 flex-col items-center px-4 pb-10 pt-12 sm:pt-16">
        <h1 className="font-serif text-[44px] leading-none text-white sm:text-[60px]">
          pling<span className="text-accent">plong</span>
        </h1>
        <p className="mt-3 text-center text-[17px] text-dark-muted">{t("tagline")}</p>
        <Door />
      </main>
      <footer className="flex justify-center px-4 pb-8">
        <LanguageSwitcher />
      </footer>
    </div>
  );
}
