import { PAGE_PAIRS, pageMetadata } from "@/lib/seo";
import { MarketingShell } from "@/components/marketing/MarketingShell";
import { PRICING, formatRm, publicPlans } from "@/lib/pricing";
import { clinicContent } from "@/lib/clinic-content";
import Link from "next/link";
export const metadata = pageMetadata({
  locale: "ms",
  path: PAGE_PAIRS.pricing.ms,
  alternates: PAGE_PAIRS.pricing,
  title: "Harga HealthOS Malaysia | Pelan klinik Sumero",
  description:
    "Bandingkan kadar bulanan, tahunan dan Founding untuk klinik satu atau berbilang cawangan serta kos perkhidmatan tambahan.",
});
export default function Page() {
  return (
    <MarketingShell locale="ms">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <p className="eyebrow">Sumero Technologies</p>
        <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
          Harga HealthOS
        </h1>
        <p className="mt-5 leading-7">
          Harga dalam ringgit Malaysia. Tiada yuran permulaan. Pelan tahunan
          bersamaan harga 10 bulan.
        </p>
        <div className="my-9 grid gap-6 md:grid-cols-2">
          {publicPlans.map((k) => {
            const p = PRICING[k];
            return (
              <article
                className="rounded-3xl border border-blue-200 bg-blue-50 p-7"
                key={k}
              >
                <h2 className="text-2xl font-semibold">{p.name}</h2>
                <p className="mt-3">
                  {k === "professional" ? "Satu cawangan" : "Dua cawangan"}
                </p>
                <p className="my-4 text-xl font-bold">
                  {formatRm(p.monthly)} sebulan atau {formatRm(p.annual)}{" "}
                  setahun
                </p>
                <p className="mb-5 leading-7">{clinicContent.ms[k]}</p>
                <Link
                  className="primary-cta"
                  href={"/ms/hubungi?plan=" + encodeURIComponent(p.name)}
                >
                  Tempah demo {p.name}
                </Link>
              </article>
            );
          })}
        </div>
        <p className="leading-7">
          Setiap cawangan tambahan dalam pelan Multi-Branch berharga{" "}
          {formatRm(PRICING.multiBranch.extra.monthly)} sebulan atau{" "}
          {formatRm(PRICING.multiBranch.extra.annual)} setahun. Contohnya, tiga
          cawangan berharga{" "}
          {formatRm(
            PRICING.multiBranch.monthly + PRICING.multiBranch.extra.monthly,
          )}{" "}
          sebulan.
        </p>
        <h2 className="mt-10 text-2xl font-semibold">
          Kadar Founding untuk klinik yang layak
        </h2>
        <p className="my-4">
          Sumero perlu mengesahkan kelayakan dan ketersediaan terlebih dahulu.
          Kadar biasa terpakai bagi klinik di luar program.
        </p>
        {publicPlans.map((k) => (
          <p key={k} className="mb-2">
            <strong>{PRICING[k].name}</strong> ·{" "}
            {formatRm(PRICING[k].founding.monthly)} sebulan atau{" "}
            {formatRm(PRICING[k].founding.annual)} setahun
          </p>
        ))}
        <Link
          className="mt-3 inline-block text-blue-700 underline"
          href="/ms/hubungi?plan=Founding%20Clinic%20Programme"
        >
          Tanya tentang kelayakan
        </Link>
        <h2 className="mt-10 text-2xl font-semibold">Perkhidmatan tambahan</h2>
        <ul className="my-5 list-disc space-y-3 pl-5">
          <li>
            Migrasi hamparan data pesakit atau katalog berstruktur bermula
            daripada {formatRm(PRICING.onboarding.migrationFrom)}.
          </li>
          <li>
            Latihan di lokasi berharga {formatRm(PRICING.onboarding.onsiteDay)}{" "}
            sehari, dengan kos perjalanan tambahan di luar Lembah Klang.
          </li>
          <li>
            Sokongan keutamaan bermula daripada{" "}
            {formatRm(PRICING.onboarding.prioritySupportFrom)} sebulan.
          </li>
          <li>
            Migrasi kompleks, pelaksanaan di lokasi, laporan khas dan integrasi
            tertakluk pada sebut harga.
          </li>
        </ul>
        <p className="leading-7 text-slate-600">
          Import MyKad memerlukan pembaca serasi dan komputer Windows.
          Peringatan WhatsApp memerlukan sambungan dan persetujuan. e-Invois
          memerlukan penilaian dan pengaktifan berasingan. Sahkan skop ciri
          tambahan dan caj dalam cadangan klinik. Lejar am dan bantuan klinikal
          AI tidak termasuk dalam pelan biasa.
        </p>
        <div className="mt-7 flex flex-wrap gap-5 text-blue-700 underline">
          <Link href="/ms/sistem-pengurusan-klinik#pricing">
            Bandingkan ciri pelan
          </Link>
          <Link href="/ms/terma#billing">Terma langganan</Link>
        </div>
      </div>
    </MarketingShell>
  );
}
