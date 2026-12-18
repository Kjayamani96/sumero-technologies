import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { bizEnquiry } from "@/components/marketing/CompanyProducts";
import { MarketingShell } from "@/components/marketing/MarketingShell";
import dashboard from "@/public/marketing/bizos/desktop.png";
import sales from "@/public/marketing/bizos/business-intelligence.png";
import ageing from "@/public/marketing/bizos/mobile-ageing.png";

export const metadata = pageMetadata({
  title: "Sumero BizOS | Features, Pricing & 14-Day Free Trial",
  description:
    "Explore BizOS for Malaysian SMEs. Manage quotes, jobs, purchasing and payments. Compare proposed plans from RM49/month and try the pilot free for 14 days.",
  path: "/products/sumero-bizos",
});

const trial = "https://bizos.sumerotech.com/plans#pricing";
const primary = "inline-flex items-center justify-center rounded-full bg-cyan-300 px-6 py-3.5 text-sm font-bold text-[#07142f] transition-colors hover:bg-cyan-200";
const heading = "text-3xl font-semibold tracking-tight sm:text-4xl";
const wrap = "mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-20";

const features = [
  ["Customers & quotations", "Keep customer details with each quote. List the work and prices, then turn an accepted quote into an invoice without retyping it."],
  ["Jobs & materials", "Schedule site visits, assign team members and record materials used. Review photos of completed work before you close the job."],
  ["Purchasing & stock", "Raise a purchase request, review approvals and match orders to deliveries. Track stock movements between warehouses."],
  ["People & approvals", "Plan shifts, review leave requests and approve expenses so you can see who is available for the next job."],
  ["Invoices & receipts", "Record payments against invoices, issue receipts and see which customers still owe money."],
  ["Sales & cash flow", "Compare invoiced sales with cash received. Review monthly trends and upcoming payments before planning purchases."],
];

const plans = [
  { name: "Starter", monthly: 49, users: 2, storage: 1, scope: "Sales and purchasing" },
  { name: "Business", monthly: 99, users: 5, storage: 5, scope: "Everything in Starter, plus automation and reporting" },
  { name: "Pro", monthly: 199, users: 15, storage: 20, scope: "Everything in Business, plus advanced accounting" },
];

export default function BizOSPage() {
  return (
    <MarketingShell>
      <section className="bg-linear-to-br from-[#07142f] via-[#0c2656] to-[#12438c] text-white">
        <div className={wrap + " grid items-center gap-10 lg:grid-cols-[5fr_6fr]"}>
          <div>
            <Link href="/products" className="text-sm font-medium text-cyan-200 hover:underline">← All products</Link>
            <h1 className="mt-7 text-4xl font-semibold tracking-tight sm:text-6xl lg:text-5xl xl:text-6xl">Sumero BizOS</h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-blue-100">
              Take a job from quotation to final payment. Malaysian small businesses can schedule teams, track materials and follow up on unpaid invoices in one workspace.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <a href={trial} className={primary}>Start a 14-day free trial →</a>
              <a href="#pricing" className="py-2 text-sm font-semibold underline underline-offset-4">Compare plans</a>
            </div>
            <p className="mt-5 text-sm leading-6 text-blue-100">
              Pilot for new owners · No card required · No automatic charges
              <br />Use fictional business and customer data only.
            </p>
          </div>
          <a href={dashboard.src} target="_blank" rel="noopener" className="block min-w-0 rounded-2xl bg-white/10 p-2 shadow-2xl ring-1 ring-white/20">
            <Image src={dashboard} alt="BizOS demo dashboard with fictional sales, collections and pending orders. Open full size in a new tab." sizes="(min-width: 1024px) 620px, 95vw" loading="eager" className="w-full rounded-xl" />
          </a>
        </div>
      </section>

      <section className={wrap}>
        <h2 className={heading}>What your team can do in BizOS</h2>
        <div className="mt-9 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(([title, body], i) => (
            <article key={title} className="border-t border-blue-200 pt-5">
              <span className="text-sm font-semibold text-blue-700" aria-hidden>0{i + 1}</span>
              <h3 className="mt-2 text-xl font-semibold">{title}</h3>
              <p className="mt-2 leading-7 text-slate-600">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-slate-50">
        <div className={wrap + " grid items-center gap-10 lg:grid-cols-[2fr_3fr]"}>
          <div>
            <h2 className={heading}>Which invoices need a follow-up?</h2>
            <p className="mt-5 leading-7 text-slate-600">
              Start with the sales report to see how much you invoiced and collected this month. Open the ageing report on your phone to find the oldest unpaid balances before calling a customer.
            </p>
            <p className="mt-4 text-sm text-slate-600">Select a demo screen to enlarge it. All records shown are fictional.</p>
          </div>
          <div className="grid grid-cols-[2fr_1fr] items-center gap-3 sm:gap-6">
            {([[sales, "Sales and cash flow"], [ageing, "Mobile receivables"]] as const).map(([image, label]) => (
              <a key={label} href={image.src} target="_blank" rel="noopener" aria-label={label + " full size (opens in a new tab)"}>
                <Image src={image} alt={label} sizes="(min-width: 768px) 480px, 65vw" className="mx-auto max-h-[480px] w-auto rounded-xl border border-slate-200 shadow-md" />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className={wrap}>
        <h2 className={heading}>Compare BizOS plans</h2>
        <p className="mt-4 max-w-2xl leading-7 text-slate-600">
          These are proposed prices per company in Malaysian ringgit. Annual pricing gives you 12 months for the price of 10. Plan features and limits may change before launch.
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {plans.map(({ name, monthly, users, storage, scope }) => (
            <article key={name} className="rounded-3xl border border-blue-200 bg-linear-to-b from-blue-50 to-white p-6 lg:p-8">
              <h3 className="text-xl font-semibold text-blue-800">{name}</h3>
              <p className="mt-5 text-slate-600">
                <strong className="text-4xl tracking-tight text-slate-950">{`RM${monthly}`}</strong> / month
              </p>
              <p className="mt-2 font-medium">{`RM${(monthly * 10).toLocaleString("en-MY")} / year`}</p>
              <p className="mt-6 border-t border-blue-200 pt-5 font-semibold">{users} users · {storage} GB storage</p>
              <p className="mt-2 leading-7 text-slate-600">{scope}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#0b1939] text-white">
        <div className={wrap + " grid gap-9 lg:grid-cols-2"}>
          <div>
            <h2 className={heading}>Try BizOS free for 14 days</h2>
            <p className="mt-4 max-w-lg leading-7 text-blue-100">
              Use fictional records only during the pilot. Payments are simulated. Live messages and tax submissions are unavailable.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-5">
              <a className={primary} href={trial}>Choose a trial plan →</a>
              <Link href={bizEnquiry} className="py-2 text-sm font-semibold underline underline-offset-4">Ask about BizOS</Link>
            </div>
          </div>
          <ol className="list-decimal space-y-4 pl-5 leading-7 text-blue-100 marker:font-bold marker:text-cyan-300">
            <li className="pl-2">Choose a plan on the BizOS site, create a new owner account and verify your email in the same browser.</li>
            <li className="pl-2">Create your first demo company. That date counts as day one in Malaysia time.</li>
            <li className="pl-2">Try a sample job from quote to receipt. The trial ends after 14 days without a charge or automatic upgrade.</li>
          </ol>
        </div>
      </section>
    </MarketingShell>
  );
}
