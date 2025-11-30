import type { Metadata } from "next";
import { getDictionary, type Locale } from "@/i18n";
import Link from "next/link";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: "???? ????? ???????? ???????",
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: Locale };
}) {
  const dict = getDictionary(params.locale);
  const isRtl = params.locale === "ar";

  return (
    <div data-locale={params.locale} className={isRtl ? "rtl" : "ltr"}>
      <div className="navbar bg-base-100 shadow-sm">
        <div className="flex-1">
          <Link href={`/${params.locale}`} className="btn btn-ghost text-xl">
            {dict.appName}
          </Link>
        </div>
        <div className="flex-none gap-2">
          <Link href={`/${params.locale}/projects`} className="btn btn-ghost">
            {dict.nav.projects}
          </Link>
          <Link href={`/${params.locale}`} className="btn btn-ghost">
            {dict.nav.dashboard}
          </Link>
          <LanguageSwitcher locale={params.locale} />
        </div>
      </div>
      <main className="container mx-auto px-4 py-6">{children}</main>
    </div>
  );
}

