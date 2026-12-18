import {CONTACT_EMAIL} from "@/lib/contact";
import Link from "next/link";
import { GUIDE_PATHS } from "@/lib/guide-paths";
import { HOME_PAGES,pageMetadata } from "@/lib/seo";
import { CompanyProducts } from "@/components/marketing/CompanyProducts";
import { CompanyMark } from "@/components/marketing/CompanyMark";
import { MarketingShell } from "@/components/marketing/MarketingShell";

export const metadata = pageMetadata({
  title: "Sumero Technologies | Software for Clinics and Businesses",
  description:
    "Sumero Technologies builds software in Malaysia. Explore HealthOS for private clinics and BizOS for customer records, quotations, invoices and payments.",
  path: "/",alternates:HOME_PAGES,
});

export default function HomePage() {
  return (
    <MarketingShell>
      <section className="bg-[radial-gradient(ellipse_at_76%_50%,#104e89_0%,#0b2350_35%,#07142f_74%)] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-3 px-5 pt-12 sm:px-6 md:grid-cols-[1.1fr_1fr] md:py-12 lg:px-8">
          <div>
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[.19em] text-teal-200">
              <span className="h-px w-8 bg-teal-300" />
              Software built in Malaysia
            </p>
            <h1 className="mt-5 text-[clamp(2.3rem,12vw,4.9rem)] font-semibold leading-[1.08] tracking-[-.055em] md:text-[clamp(2.75rem,5.7vw,4.9rem)]">
              Sumero <span className="block text-cyan-300">Technologies</span>
            </h1>
            <p className="mt-5 max-w-lg leading-relaxed text-slate-200 sm:text-lg lg:text-xl">
              We build software for private clinics and small businesses.
              HealthOS helps clinic teams manage patient visits. BizOS helps
              businesses track sales from quote to payment.
            </p>
            <div className="mt-7 flex flex-wrap gap-3 text-sm font-semibold">
              <a
                href="#products"
                className="rounded-full bg-cyan-300 px-5 py-3.5 text-slate-950 hover:bg-cyan-200"
              >
                Our products ↓
              </a>
              <a
                href="/about"
                className="rounded-full border border-white/40 px-5 py-3.5 hover:bg-white/10"
              >
                About us
              </a>
            </div>
          </div>
          <CompanyMark />
        </div>
      </section>
      <section
        id="products"
        className="mx-auto max-w-7xl px-5 py-12 sm:px-6 lg:px-8 lg:py-16"
      >
        <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Our products
          </h2>
          <Link
            className="text-sm font-semibold text-blue-700 hover:underline"
            href="/products"
          >
            View all products →
          </Link>
        </div>
        <CompanyProducts />
      </section>
      <section id="about" className="bg-slate-50">
        <div className="mx-auto grid max-w-7xl gap-7 px-5 py-16 sm:px-6 md:grid-cols-2 lg:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.18em] text-blue-700">
              About Sumero Technologies
            </p>
            <h2 className="mt-4 max-w-md text-3xl font-semibold tracking-tight sm:text-4xl">
              Built around the people doing the work.
            </h2>
          </div>
          <div className="space-y-5 leading-7 text-slate-600">
            <p>
              Sumero Technologies is a Malaysian software company. We build
              tools for the moments when work changes hands, whether a
              receptionist passes a visit to a doctor or a sales team hands a
              quotation to accounts.
            </p>
            <p id="technology">
              Our approach is to keep related records together, make the next
              step clear and give each team member access to the tools they
              need.
            </p>
            <a
              className="inline-block font-semibold text-blue-700 hover:underline"
              href={"mailto:"+CONTACT_EMAIL}
            >
              {CONTACT_EMAIL} ↗
            </a>
          </div>
        </div>
      </section>
      <nav
        aria-label="HealthOS resources"
        className="mx-auto flex max-w-7xl flex-wrap gap-x-6 gap-y-3 px-5 py-8 text-sm text-slate-600 sm:px-6 lg:px-8 [&_a:hover]:underline"
      >
        <strong>HealthOS resources</strong>
        <Link href="/clinic-management-system-malaysia">
          Clinic software in Malaysia
        </Link>
        <Link href={GUIDE_PATHS.costs.en}>Compare first-year costs</Link>
        <Link href={GUIDE_PATHS.walkthrough.en}>Follow a patient visit</Link>
        <Link href="/guides">Clinic guides</Link>
        <Link href="/ms/hubungi" lang="ms">
          Tempah demo
        </Link>
      </nav>
    </MarketingShell>
  );
}
