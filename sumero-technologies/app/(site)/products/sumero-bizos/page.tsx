import { pageMetadata } from "@/lib/seo";
import { bizEnquiry } from "@/components/marketing/CompanyProducts";
import { MarketingShell } from "@/components/marketing/MarketingShell";
import Image from "next/image";
import dashboard from "@/public/marketing/bizos/desktop.png";
import sales from "@/public/marketing/bizos/business-intelligence.png";
import ageing from "@/public/marketing/bizos/mobile-ageing.png";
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
          <Link
            href={bizEnquiry}
            className="mt-8 inline-block rounded-full bg-cyan-300 px-6 py-4 text-sm font-semibold text-slate-950 hover:bg-cyan-200"
          >
            Ask about BizOS availability →
          </Link>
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
      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
          <h2 className="text-3xl font-semibold tracking-tight">
            Inside BizOS
          </h2>
          <p className="mb-9 mt-3 text-slate-600">
            These screens use fictional records from the demo workspace. Select
            a preview to see it at full size.
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            {(
              [
                [
                  dashboard,
                  "Business dashboard",
                  "Compare invoiced sales and payments received, then review overdue invoices and pending orders.",
                ],
                [
                  sales,
                  "Sales and cash flow",
                  "Review monthly sales trends, operating margin and expected cash movements.",
                ],
                [
                  ageing,
                  "Receivables on mobile",
                  "See how much a customer owes and how long each balance has been outstanding.",
                ],
              ] as const
            ).map(([image, title, copy], i) => (
              <figure
                key={i}
                className={
                  i === 0
                    ? "rounded-3xl border border-slate-200 bg-white p-5 md:col-span-2 md:grid md:grid-cols-[1fr_2fr] md:items-center md:gap-8 md:p-8"
                    : "rounded-3xl border border-slate-200 bg-white p-5 md:p-8"
                }
              >
                <figcaption className="mb-5">
                  <h3 className="text-xl font-semibold">{title}</h3>
                  <p className="mt-3 leading-7 text-slate-600">{copy}</p>
                </figcaption>
                <a
                  href={image.src}
                  target="_blank"
                  rel="noopener"
                  aria-label={String(title) + " full size (opens in a new tab)"}
                >
                  <Image
                    src={image}
                    alt={String(title)}
                    className="mx-auto h-auto max-h-[520px] w-auto max-w-full rounded-xl border border-slate-200 shadow-sm"
                    sizes="(max-width:768px) 93vw, 750px"
                  />
                </a>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
