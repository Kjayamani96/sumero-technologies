import { PAGE_PAIRS, pageMetadata } from "@/lib/seo";
import { CompanyProducts } from "@/components/marketing/CompanyProducts";
import { MarketingShell } from "@/components/marketing/MarketingShell";
export const metadata = pageMetadata({
  title: "HealthOS and BizOS | Sumero Technologies Products",
  description:
    "Compare Sumero HealthOS for private clinics and BizOS for businesses managing customers, quotations, invoices and payments in Malaysia.",
  path: "/products", alternates: PAGE_PAIRS.products,
});
export default function ProductsPage() {
  return (
    <MarketingShell>
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-blue-700">
          Sumero Technologies
        </p>
        <h1 className="mb-10 mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
          Our products
        </h1>
        <CompanyProducts />
      </section>
    </MarketingShell>
  );
}
