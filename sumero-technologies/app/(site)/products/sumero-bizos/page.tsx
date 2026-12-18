import { pageMetadata } from "@/lib/seo";
import { bizEnquiry } from "@/components/marketing/CompanyProducts";
import { MarketingShell } from "@/components/marketing/MarketingShell";
import Link from "next/link";
export const metadata = pageMetadata({
  title: "BizOS | Business Management Software by Sumero Technologies",
  description:
    "Explore Sumero BizOS for customer records, quotations, invoicing, receipts and outstanding payments. Contact Sumero Technologies about availability.",
  path: "/products/sumero-bizos",
});
export default function BizOSPage() {
  return (
    <MarketingShell>
      <section className="bg-gradient-to-br from-[#07142f] to-[#123a79] text-white">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8 lg:py-24">
          <Link
            href="/products"
            className="text-sm font-semibold text-cyan-200 hover:underline"
          >
            ← All products
          </Link>
          <h1 className="mt-10 text-5xl font-semibold tracking-tight sm:text-7xl">
            Sumero BizOS
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-slate-200">
            Manage customer records, turn accepted quotations into invoices and
            track payments in one business workspace.
          </p>
          <a
            href={bizEnquiry}
            className="mt-8 inline-block rounded-full bg-cyan-300 px-6 py-4 text-sm font-semibold text-slate-950 hover:bg-cyan-200"
          >
            Ask about BizOS availability ↗
          </a>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-semibold tracking-tight">
          From quotation to receipt
        </h2>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {[
            [
              "Prepare a quotation",
              "Choose a customer, list the work and review the quoted amount.",
            ],
            [
              "Issue an invoice",
              "Convert the accepted quotation into an invoice using the details already recorded.",
            ],
            [
              "Track payments",
              "Record payments, issue receipts and check which balances still need follow-up.",
            ],
          ].map(([title, copy], i) => (
            <div key={title} className="border-t border-blue-200 pt-5">
              <span className="font-semibold text-blue-700">0{i + 1}</span>
              <h3 className="my-3 text-xl font-semibold">{title}</h3>
              <p className="leading-7 text-slate-600">{copy}</p>
            </div>
          ))}
        </div>
      </section>
    </MarketingShell>
  );
}
