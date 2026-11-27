import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("notFound");
  return (
    <main id="main" className="flex min-h-dvh flex-col items-center justify-center bg-navy px-6 text-center text-dark-text">
      <h1 className="font-serif text-[40px] leading-tight text-white">{t("title")}</h1>
      <p className="mt-3 text-[17px] text-dark-muted">{t("body")}</p>
      <p className="mt-8">
        <Link href="/" className="font-[700] text-dark-accent underline hover:text-white">
          {t("toDoor")}
        </Link>
      </p>
    </main>
  );
}
