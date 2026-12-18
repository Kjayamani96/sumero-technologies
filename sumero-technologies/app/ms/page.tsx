import Link from "next/link";
import { HOME_PAGES, pageMetadata } from "@/lib/seo";
import { CompanyProducts } from "@/components/marketing/CompanyProducts";
import { CompanyMark } from "@/components/marketing/CompanyMark";
import { MarketingShell } from "@/components/marketing/MarketingShell";
import { GUIDE_PATHS } from "@/lib/guide-paths";
export const metadata = pageMetadata({
  title: "Sumero Technologies | Perisian Klinik dan Perniagaan di Malaysia",
  description:
    "Terokai HealthOS untuk pengurusan klinik swasta dan BizOS untuk sebut harga, invois dan bayaran perniagaan kecil di Malaysia.",
  path: "/ms",
  locale: "ms",
  alternates: HOME_PAGES,
});
export default function Page() {
  return (
    <MarketingShell locale="ms">
      <section className="bg-[radial-gradient(ellipse_at_76%_50%,#104e89_0%,#0b2350_35%,#07142f_74%)] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-3 px-5 pt-12 sm:px-6 md:grid-cols-[1.1fr_1fr] md:py-12 lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.17em] text-teal-200">
              Perisian buatan Malaysia
            </p>
            <h1 className="mt-5 text-[clamp(2.3rem,12vw,4.9rem)] font-semibold leading-[1.08] tracking-[-.055em] md:text-[clamp(2.75rem,5.7vw,4.9rem)]">
              Sumero <span className="block text-cyan-300">Technologies</span>
            </h1>
            <p className="mt-5 max-w-lg leading-relaxed text-slate-200 sm:text-lg lg:text-xl">
              Kami membangunkan perisian untuk klinik swasta dan perniagaan
              kecil. HealthOS membantu pasukan klinik mengurus lawatan pesakit.
              BizOS membantu anda menjejaki jualan daripada sebut harga hingga
              bayaran.
            </p>
            <div className="mt-7 flex flex-wrap gap-3 text-sm font-semibold">
              <a
                href="#products"
                className="rounded-full bg-cyan-300 px-4 py-3.5 text-slate-950 hover:bg-cyan-200"
              >
                Produk kami ↓
              </a>
              <a
                href="#about"
                className="rounded-full border border-white/40 px-4 py-3.5 hover:bg-white/10"
              >
                Tentang kami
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
        <h2 className="mb-7 text-3xl font-semibold tracking-tight sm:text-4xl">
          Produk kami
        </h2>
        <CompanyProducts ms />
      </section>
      <section id="about" className="bg-slate-50">
        <div className="mx-auto grid max-w-7xl gap-7 px-5 py-16 sm:px-6 md:grid-cols-2 lg:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.18em] text-blue-700">
              Tentang Sumero Technologies
            </p>
            <h2 className="mt-4 max-w-md text-3xl font-semibold tracking-tight">
              Direka mengikut cara pasukan anda bekerja.
            </h2>
          </div>
          <div className="space-y-5 leading-7 text-slate-600">
            <p>
              Sumero Technologies ialah syarikat perisian Malaysia. Kami
              membantu pasukan berkongsi maklumat semasa menyerahkan tugas, sama
              ada daripada petugas kaunter kepada doktor atau daripada pasukan
              jualan kepada bahagian akaun.
            </p>
            <p>
              Kami menghubungkan rekod yang berkaitan supaya setiap ahli pasukan
              tahu tindakan seterusnya dan dapat menggunakan alat yang
              diperlukan.
            </p>
            <Link
              className="inline-block font-semibold text-blue-700 hover:underline"
              href="/ms/hubungi?topic=general"
            >
              Hubungi kami →
            </Link>
          </div>
        </div>
      </section>
      <nav
        aria-label="Rujukan HealthOS"
        className="mx-auto flex max-w-7xl flex-wrap gap-5 px-5 py-8 text-sm text-slate-600 [&_a:hover]:underline"
      >
        <strong>Rujukan HealthOS</strong>
        <Link href="/ms/sistem-pengurusan-klinik">
          Sistem pengurusan klinik
        </Link>
        <Link href={GUIDE_PATHS.costs.ms}>Kos tahun pertama</Link>
        <Link href={GUIDE_PATHS.walkthrough.ms}>Aliran lawatan pesakit</Link>
        <Link href="/ms/panduan">Panduan klinik</Link>
        <Link href="/ms/hubungi">Tempah demo</Link>
      </nav>
    </MarketingShell>
  );
}
