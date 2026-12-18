import { Suspense } from "react";
import Link from "next/link";
import { BusinessContact } from "./BusinessContact";
import { ContactForm } from "./ContactForm";
import { MarketingShell } from "./MarketingShell";
export function EnquiryPage({ ms = false }: { ms?: boolean }) {
  const locale = ms ? "ms" : "en";
  return (
    <MarketingShell locale={locale}>
      <section className="bg-gradient-to-br from-blue-50 via-white to-teal-50">
        <div className="mx-auto grid max-w-6xl items-start gap-9 px-5 py-12 lg:grid-cols-[.8fr_1fr] lg:gap-16 lg:py-20">
          <div>
            <p className="eyebrow">Sumero Technologies</p>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight lg:text-5xl">
              {ms ? "Hubungi kami" : "Contact us"}
            </h1>
            <p className="mt-5 leading-7 text-slate-600">
              {ms
                ? "Pilih jenis pertanyaan untuk menempah demo HealthOS, bertanya tentang percubaan BizOS selama 14 hari atau menghubungi pasukan kami."
                : "Choose a topic to book a HealthOS demo, ask about the 14-day BizOS trial or send a general enquiry."}
            </p>
            <BusinessContact ms={ms} />
            <div className="mt-8 hidden space-y-4 border-t border-slate-200 pt-6 text-sm text-slate-600 lg:block">
              <Link
                className="block hover:underline"
                href={
                  ms
                    ? "/ms/sistem-pengurusan-klinik"
                    : "/products/sumero-healthos"
                }
              >
                {ms
                  ? "Pengurusan klinik dengan HealthOS"
                  : "Clinic management with HealthOS"}{" "}
                →
              </Link>
              <Link
                className="block hover:underline"
                href={ms ? "/ms/produk/sumero-bizos" : "/products/sumero-bizos"}
              >
                {ms
                  ? "Pengurusan perniagaan dengan BizOS"
                  : "Business management with BizOS"}{" "}
                →
              </Link>
            </div>
          </div>
          <div className="min-w-0 rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-blue-950/5 sm:p-8">
            <Suspense
              fallback={<p>{ms ? "Memuatkan borang…" : "Loading form…"}</p>}
            >
              <ContactForm locale={locale} />
            </Suspense>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
