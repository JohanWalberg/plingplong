import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { resolveLocale } from "@/lib/locale";
import { alternatesFor } from "@/lib/seo";
import { Door } from "@/components/door/door";
import { LanguageSwitcher } from "@/components/site/language-switcher";

/**
 * The front page is a doorbell. It sits in its own route group so it gets
 * neither the site header nor the footer; the rental search lives on at
 * /homes and is one quiet link away.
 */
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: "door" });
  return { title: { absolute: t("metaTitle") }, description: t("metaDescription"), alternates: alternatesFor(locale, () => "/") };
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
      <footer className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 px-4 pb-8 text-[14px] text-dark-muted">
        <span>
          {t("homesQuestion")}{" "}
          <Link href="/homes" className="font-[700] text-dark-accent underline hover:text-white">
            {t("homesLink")}
          </Link>
        </span>
        <LanguageSwitcher variant="dark" />
      </footer>
    </div>
  );
}
