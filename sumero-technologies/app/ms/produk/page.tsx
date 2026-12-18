import { PAGE_PAIRS, pageMetadata } from "@/lib/seo";
import { MarketingShell } from "@/components/marketing/MarketingShell";
import { CompanyProducts } from "@/components/marketing/CompanyProducts";
export const metadata = pageMetadata({
  locale: "ms",
  path: PAGE_PAIRS.products.ms,
  alternates: PAGE_PAIRS.products,
  title: "Produk Sumero Technologies | HealthOS dan BizOS",
  description:
    "Bandingkan HealthOS untuk klinik dengan BizOS untuk perniagaan kecil. Lihat ciri, harga dan pilihan percubaan.",
});
export default function Page() {
  return (
    <MarketingShell locale="ms">
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-blue-700">
          Sumero Technologies
        </p>
        <h1 className="mb-10 mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
          Produk kami
        </h1>
        <CompanyProducts ms />
      </section>
    </MarketingShell>
  );
}
