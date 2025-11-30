"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/i18n";

export function LanguageSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname() || "/";
  const segments = pathname.split("/").filter(Boolean);
  const currentLocale = segments[0] as Locale | undefined;
  const rest = segments.slice(1).join("/");

  const target = (l: Locale) => `/${l}/${rest}`;

  return (
    <div className="join">
      <Link href={target("ar")} className={`btn btn-sm join-item ${locale === "ar" ? "btn-primary" : ""}`}>
        ???????
      </Link>
      <Link href={target("en")} className={`btn btn-sm join-item ${locale === "en" ? "btn-primary" : ""}`}>
        English
      </Link>
    </div>
  );
}

