import { BusinessContact } from "@/components/marketing/BusinessContact";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/MarketingShell";
import { PAGE_PAIRS, pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata({
  title: "About Sumero Technologies | Malaysian Software Company",
  description:
    "Learn why Sumero Technologies builds HealthOS for private clinics and BizOS for small businesses in Malaysia.",
  path: "/about", alternates: PAGE_PAIRS.about,
});
export default function About() {
  return (
    <MarketingShell>
      <section className="bg-gradient-to-br from-[#07142f] to-[#123a79] text-white">
        <div className="mx-auto max-w-6xl px-5 py-16 lg:py-24">
          <p className="text-sm font-semibold uppercase tracking-widest text-cyan-200">
            About us
          </p>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-6xl">
            Sumero Technologies
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">
            We are a Malaysian software company. We build HealthOS for private
            clinics and BizOS for small businesses that manage sales, invoices
            and payments.
          </p>
          <Link
            className="mt-8 inline-block rounded-full bg-cyan-300 px-6 py-4 text-sm font-semibold text-slate-950 hover:bg-cyan-200"
            href="/products"
          >
            Explore our products →
          </Link>
        </div>
      </section>
      <div className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-10 md:grid-cols-2">
          {[
            [
              "Our mission",
              "Help people spend less time re-entering details and chasing updates. We design software that keeps the relevant records together as work passes from one person to another.",
            ],
            [
              "Our vision",
              "We want small teams in Malaysia to have a clear view of their work, from the first conversation with a patient or customer to the final follow-up.",
            ],
          ].map(([title, body]) => (
            <section key={title} className="border-t-2 border-teal-500 pt-6">
              <h2 className="text-2xl font-semibold">{title}</h2>
              <p className="mt-4 leading-7 text-slate-600">{body}</p>
            </section>
          ))}
        </div>
        <section className="mt-12 rounded-3xl bg-blue-50 p-7 sm:p-10">
          <h2 className="text-2xl font-semibold">How we design our products</h2>
          <p className="my-5 max-w-3xl leading-7 text-slate-700">
            We start with a routine task and ask who needs the information next.
            In HealthOS, the front desk registers a visit that the doctor can
            pick up. In BizOS, a team can turn an accepted quotation into an
            invoice without typing it all again.
          </p>
          <Link
            className="font-semibold text-blue-700 hover:underline"
            href="/contact?topic=general"
          >
            Contact Sumero Technologies →
          </Link>
        </section>
        <BusinessContact/>
      </div>
    </MarketingShell>
  );
}
