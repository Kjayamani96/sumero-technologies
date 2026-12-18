import { HEALTHOS_LOGIN_URL, BIZOS_LOGIN_URL } from "@/lib/workspace";
import { PAGE_PAIRS, CONTACT_PAGES, CLINIC_PAGES, HOME_PAGES } from "@/lib/seo";
import { business } from "@/lib/company";
import { CONTACT_EMAIL } from "@/lib/contact";
import { GUIDE_HUBS } from "@/lib/guide-paths";
import Image from "next/image";
import Link from "next/link";

export function SiteFooter({ locale = "en" }: { locale?: "en" | "ms" }) {
  const ms = locale === "ms";
  const groups = [
    [
      ms ? "Produk" : "Products",
      [
        ["HealthOS", PAGE_PAIRS.healthos[locale]],
        [
          ms ? "Harga HealthOS" : "HealthOS pricing",
          PAGE_PAIRS.pricing[locale],
        ],
        ["BizOS", PAGE_PAIRS.bizos[locale]],
        [
          ms ? "Harga BizOS" : "BizOS pricing",
          PAGE_PAIRS.bizos[locale] + "#pricing",
        ],
        [ms ? "Semua produk" : "All products", PAGE_PAIRS.products[locale]],
        [
          ms ? "Untuk klinik di Malaysia" : "For Malaysian clinics",
          CLINIC_PAGES[locale],
        ],
        [ms ? "Panduan klinik" : "Clinic guides", GUIDE_HUBS[locale]],
      ],
    ],
    [
      ms ? "Syarikat" : "Company",
      [
        [ms ? "Tentang kami" : "About us", PAGE_PAIRS.about[locale]],
        [
          ms ? "Cara kami bekerja" : "Technology",
          ms ? "/ms#about" : "/#technology",
        ],
        [
          ms ? "Hubungi kami" : "Contact us",
          CONTACT_PAGES[locale] + "?topic=general",
        ],
        [
          ms ? "Tempah demo HealthOS" : "Book a HealthOS demo",
          CONTACT_PAGES[locale],
        ],
        [ms ? "Log masuk HealthOS" : "HealthOS sign-in", HEALTHOS_LOGIN_URL],
        [ms ? "Log masuk BizOS" : "BizOS sign-in", BIZOS_LOGIN_URL],
      ],
    ],
    [
      ms ? "Keselamatan dan dasar" : "Trust & legal",
      [
        [
          ms ? "Keselamatan HealthOS" : "HealthOS security",
          PAGE_PAIRS.security[locale],
        ],
        [ms ? "Terma penggunaan" : "Terms of use", PAGE_PAIRS.terms[locale]],
        [ms ? "Dasar privasi" : "Privacy policy", PAGE_PAIRS.privacy[locale]],
        [
          ms ? "Pemadaman data" : "Data deletion",
          PAGE_PAIRS.datadeletion[locale],
        ],
      ],
    ],
  ] as const;
  return (
    <footer className="bg-[#0b1026] text-white">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 text-sm sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="space-y-4">
            <Link href={HOME_PAGES[locale]}>
              <Image
                src="/brand/sumero-technologies-white.png"
                alt="Sumero Technologies"
                sizes="210px"
                width={2172}
                height={724}
                className="mb-4 h-auto w-[210px]"
              />
            </Link>
            <p className="font-semibold">
              SUMERO TECHNOLOGIES
              <br />
              SSM {business.registration}
            </p>
            <address className="not-italic leading-6 text-slate-300">
              {business.street},<br />
              {business.postcode} {business.city}, {business.state}, Malaysia
            </address>
            <div className="space-y-2 text-cyan-200 [&_a]:block [&_a:hover]:underline">
              <a href={"tel:" + business.phone}>{business.phoneDisplay}</a>
              <a href={"mailto:" + CONTACT_EMAIL}>{CONTACT_EMAIL}</a>
            </div>
          </div>
          {groups.map(([label, links]) => (
            <nav key={label} aria-label={label}>
              <p className="mb-4 font-heading text-xs font-semibold uppercase tracking-wider text-cyan-300">
                {label}
              </p>
              <ul className="space-y-3 text-slate-300">
                {links.map(([name, href]) => (
                  <li key={name}>
                    {href.startsWith("https:") ? (
                      <a
                        className="font-semibold text-white hover:underline"
                        href={href}
                      >
                        {name} ↗
                      </a>
                    ) : (
                      <Link
                        href={href}
                        className="hover:text-white hover:underline"
                      >
                        {name}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-white/10 pt-6 text-sm text-slate-300">
          <p>
            © {new Date().getFullYear()} Sumero Technologies.{" "}
            {ms ? "Hak cipta terpelihara." : "All rights reserved."}
          </p>
          <div className="flex flex-wrap gap-5 text-cyan-200">
            <a
              href="https://www.instagram.com/sumerotech/"
              className="hover:underline"
            >
              Instagram · @sumerotech
            </a>
            <a
              href="https://www.linkedin.com/company/sumero-technologies/"
              className="hover:underline"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
