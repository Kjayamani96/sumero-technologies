import { GUIDE_PATHS } from "@/lib/guide-paths";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HealthOSShowcase } from "@/components/marketing/HealthOSShowcase";
import { WorkflowPipeline } from "@/components/marketing/WorkflowPipeline";
import {
  IconArrowPath,
  IconBuilding,
  IconChart,
  IconShield,
} from "@/components/marketing/MarketingIcons";
import { MarketingShell } from "@/components/marketing/MarketingShell";
import { formatRm, PRICING } from "@/lib/pricing";

export const metadata: Metadata = pageMetadata({
  title: "Clinic Management Software Malaysia | SUMERO HealthOS",
  description:
    "Clinic management software for Malaysian private clinics. HealthOS connects registration, consultation, dispensing, billing and follow-up. Book a demo.",
  path: "/",
});

const principles = [
  {
    icon: IconArrowPath,
    title: "Connected workflows",
    body: "We bring related work into one clear system, reducing duplication and helping teams stay aligned.",
  },
  {
    icon: IconChart,
    title: "Operational clarity",
    body: "We make important information easier to understand, so people can act with confidence.",
  },
  {
    icon: IconShield,
    title: "Built for trust",
    body: "We design dependable products with sensible access controls, traceability and long-term use in mind.",
  },
] as const;

export default function HomePage() {
  return (
    <MarketingShell>
      <section className="relative overflow-hidden border-b border-slate-200">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_85%_10%,rgba(0,212,255,0.10),transparent_62%),radial-gradient(ellipse_55%_45%_at_10%_5%,rgba(29,78,216,0.07),transparent_58%)]" />
        <div className="relative mx-auto grid grid-cols-1 max-w-7xl gap-10 px-4 py-10 sm:px-6 sm:py-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-start lg:px-8 lg:py-16">
          <div className="max-w-3xl">
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.24em] text-[#1d4ed8]">
              SUMERO Technologies
            </p>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.12] tracking-[-0.035em] text-[#0b1026] sm:text-5xl sm:leading-[1.08] lg:text-[3.5rem]">
              Clinic software for Malaysian private practices.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              With SUMERO HealthOS, your front desk can register a patient,
              your doctor can record the consultation, and your team can
              dispense medicines and issue a receipt in one shared workspace.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                data-home-action="demo"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#1d4ed8] px-7 font-heading text-sm font-semibold text-white shadow-lg shadow-blue-700/15 transition hover:-translate-y-0.5 hover:bg-[#123fb8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008bff]/40"
              >
                Book a demo
              </Link>
              <Link
                data-home-action="pricing"
                href="/pricing"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-slate-300 bg-white px-7 font-heading text-sm font-semibold text-[#0b1026] transition hover:border-[#008bff] hover:text-[#1d4ed8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008bff]/30"
              >
                Compare plans
              </Link>
            </div>
            <p className="mt-4 text-sm text-slate-600">
              Professional starts at {formatRm(PRICING.professional.monthly)}/month for one branch.
              No onboarding fee.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
            <div className="absolute inset-8 rounded-full bg-gradient-to-br from-blue-500/12 via-cyan-400/10 to-teal-400/10 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_28px_80px_-42px_rgba(11,16,38,0.35)]">
              <div className="p-7 sm:p-9">
                <div className="flex items-center justify-between gap-4">
                  <p className="font-heading text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1d4ed8]">
                    Flagship product
                  </p>
                  <span className="rounded-full bg-teal-50 px-3 py-1 font-heading text-[10px] font-semibold uppercase tracking-wider text-teal-700 ring-1 ring-teal-100">
                    Available now
                  </span>
                </div>
                <Image
                  src="/brand/sumero-healthos-horizontal.png"
                  alt="SUMERO HealthOS"
                  width={2172}
                  height={724}
                  sizes="280px"
                  className="mt-6 h-auto w-full max-w-[280px]"
                  priority
                />
                <p className="mt-5 max-w-md text-sm leading-6 text-slate-600">
                  Welcome patients, consult in a focused workspace, dispense and
                  collect payment, then follow up and understand clinic
                  activity.
                </p>
              </div>
              <div className="border-y border-slate-200 bg-[#f3f6fa] p-4 sm:p-5">
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                  <HealthOSShowcase
                    kind="registration"
                    title="Compact registration, with fictional patient details."
                  />
                </div>
              </div>
              <div className="flex items-center justify-between gap-4 px-7 py-5 sm:px-9">
                <p className="text-xs text-slate-500">
                  Built by SUMERO Technologies
                </p>
                <Link
                  href="/products/sumero-healthos"
                  className="font-heading text-sm font-semibold text-[#1d4ed8] transition hover:text-[#008bff]"
                >
                  Explore HealthOS →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="site-section">
        <p className="eyebrow">HealthOS · Everyday care, connected</p>
        <h2 className="section-title">
          One patient journey. Four clear stages.
        </h2>
        <div className="mt-8">
          <WorkflowPipeline />
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {[
            [
              "A workspace that fits",
              "Choose compact or alternative layouts for registration, consultation and dispensing.",
            ],
            [
              "Clear handovers",
              "Review patient details, medicine instructions, labels and receipts at the right step.",
            ],
            [
              "Keep the next review in view",
              "Use follow-up worklists and explore insights based on recorded clinic data.",
            ],
          ].map(([title, body]) => (
            <article
              className="rounded-2xl border border-slate-200 p-6"
              key={title}
            >
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{body}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="site-section border-t border-slate-200">
        <p className="eyebrow">For Malaysian private clinics</p>
        <h2 className="section-title">
          Choose clinic software around your everyday workflow.
        </h2>
        <p className="mt-5 max-w-3xl leading-8 text-slate-600">
          Compare HealthOS workflows, pricing, migration and setup requirements
          in English or Bahasa Malaysia.
        </p>
        <div className="mt-6 flex flex-wrap gap-4">
          <Link
            href="/clinic-management-system-malaysia"
            hrefLang="en-MY"
            className="secondary-cta"
          >
            Clinic software in Malaysia
          </Link>
          <Link
            href="/ms/sistem-pengurusan-klinik"
            hrefLang="ms-MY"
            lang="ms"
            className="secondary-cta"
          >
            Sistem pengurusan klinik
          </Link>
          <Link href="/ms/hubungi" lang="ms" hrefLang="ms-MY" className="secondary-cta">
            Tempah demo
          </Link>
        </div>
        <nav aria-label="Clinic buying guides" className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-blue-700 underline underline-offset-4">
          <Link href={GUIDE_PATHS.costs.en}>Compare first-year costs</Link>
          <Link href={GUIDE_PATHS.walkthrough.en}>Follow a patient visit</Link>
          <Link href="/guides">All clinic guides</Link>
          <Link href="/products">Explore our products</Link>
        </nav>
      </section>
      <section
        id="about"
        className="scroll-mt-24 border-b border-slate-200 bg-white"
      >
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <p className="font-heading text-xs font-semibold uppercase tracking-[0.24em] text-[#1d4ed8]">
                About SUMERO
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.025em] text-[#0b1026] sm:text-4xl">
                Practical technology, built around real work.
              </h2>
            </div>
            <div className="space-y-5 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              <p>
                SUMERO TECHNOLOGIES is a Malaysian technology business focused on
                building software products that make everyday operations
                clearer, more connected and easier to manage.
              </p>
              <p>
                SUMERO TECHNOLOGIES operates sumerotech.com and develops SUMERO
                HealthOS. For business and product enquiries, contact us at{" "}
                <a href="mailto:hello@sumerotech.com" className="font-medium text-sky-700 underline">
                  hello@sumerotech.com
                </a>.
              </p>
              <p>
                We start with the people doing the work. By understanding their
                processes, responsibilities and constraints, we build systems
                that are useful in practice—not just impressive in a
                presentation.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="technology"
        className="scroll-mt-24 border-b border-slate-200 bg-[#f3f6fa]"
      >
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <p className="font-heading text-xs font-semibold uppercase tracking-[0.24em] text-[#1d4ed8]">
            How we build
          </p>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-[-0.025em] text-[#0b1026] sm:text-4xl">
            Clear systems for demanding operations.
          </h2>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {principles.map(({ icon: Icon, title, body }) => (
              <article
                key={title}
                className="rounded-2xl border border-slate-200 bg-white p-7 shadow-[0_16px_40px_-32px_rgba(11,16,38,0.28)] transition hover:-translate-y-1 hover:border-blue-200"
              >
                <div className="inline-flex rounded-xl bg-blue-50 p-3 text-[#1d4ed8]">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-xl font-semibold tracking-[-0.015em] text-[#0b1026]">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_24px_70px_-46px_rgba(11,16,38,0.35)] lg:grid-cols-[0.9fr_1.1fr]">
            <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-14">
              <p className="font-heading text-xs font-semibold uppercase tracking-[0.24em] text-[#1d4ed8]">
                Flagship product
              </p>
              <Image
                src="/brand/sumero-healthos-horizontal.png"
                alt="SUMERO HealthOS"
                width={2172}
                height={724}
                sizes="310px"
                className="mt-6 h-auto w-full max-w-[310px]"
              />
              <h2 className="mt-8 text-3xl font-semibold tracking-[-0.025em] text-[#0b1026] sm:text-4xl">
                One workspace for the clinic day.
              </h2>
              <p className="mt-5 text-base leading-7 text-slate-600">
                HealthOS connects registration, queues, consultations,
                dispensing, billing, panel receivables and reporting for private
                clinics in Malaysia.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/products/sumero-healthos"
                  className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#1d4ed8] px-6 font-heading text-sm font-semibold text-white transition hover:bg-[#123fb8]"
                >
                  Explore HealthOS
                </Link>
                <Link
                  href="/pricing"
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-slate-300 px-6 font-heading text-sm font-semibold text-[#0b1026] transition hover:border-[#008bff] hover:text-[#1d4ed8]"
                >
                  View pricing
                </Link>
              </div>
              <p className="mt-5 text-sm text-slate-500">
                Plans start at {formatRm(PRICING.professional.monthly)}/month.
              </p>
            </div>
            <div className="relative min-h-[320px] overflow-hidden border-t border-slate-200 bg-[#f3f6fa] p-6 lg:border-l lg:border-t-0 lg:p-10">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_90%_10%,rgba(0,212,255,0.12),transparent_42%)]" />
              <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-900/10">
                <HealthOSShowcase
                  kind="dispensary"
                  title="A clear dispensary queue and workspace."
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <div className="relative overflow-hidden rounded-[2rem] bg-[#0b1026] px-8 py-12 text-white sm:px-12 sm:py-14 lg:flex lg:items-center lg:justify-between lg:gap-12">
            <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#008bff]/20 blur-3xl" />
            <div className="relative max-w-2xl">
              <div className="inline-flex rounded-xl bg-white/5 p-3 ring-1 ring-white/10">
                <IconBuilding className="h-6 w-6 text-cyan-300" />
              </div>
              <h2 className="mt-6 text-3xl font-semibold tracking-[-0.025em] sm:text-4xl">
                Let&apos;s make complex work easier.
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-300">
                Talk to us about our products, partnerships or a problem your
                organisation is working to solve.
              </p>
            </div>
            <Link
              href="/contact"
              className="relative mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-white px-7 font-heading text-sm font-semibold text-[#0b1026] transition hover:bg-cyan-50 lg:mt-0"
            >
              Contact SUMERO
            </Link>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
