import { PAGE_PAIRS, pageMetadata } from "@/lib/seo";
import { MarketingShell } from "@/components/marketing/MarketingShell";
import { clinicContent } from "@/lib/clinic-content";
import { healthOSSchema } from "@/lib/healthos-schema";
import { jsonLd } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import registration from "@/public/marketing/walkthrough/registration.webp";
import consultation from "@/public/marketing/walkthrough/consultation.webp";
import dispensary from "@/public/marketing/walkthrough/dispensary.webp";

const screens = [registration, consultation, dispensary];
export const metadata = pageMetadata({
  locale: "ms",
  path: PAGE_PAIRS.healthos.ms,
  alternates: PAGE_PAIRS.healthos,
  title: "Ciri Sumero HealthOS | Pengurusan klinik swasta",
  description:
    "Lihat proses pendaftaran, konsultasi, pendispensan, kutipan dan susulan pesakit dengan HealthOS.",
});
export default function Page() {
  return (
    <MarketingShell locale="ms">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            ...healthOSSchema("ms"),
          }),
        }}
      />
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <p className="eyebrow">Sumero Technologies</p>
        <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
          Sumero HealthOS
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
          {clinicContent.ms.intro}
        </p>
        <div className="my-8 flex flex-wrap gap-4">
          <Link className="primary-cta" href="/ms/hubungi">
            Tempah demo
          </Link>
          <Link className="secondary-cta" href="/ms/harga">
            Bandingkan harga
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {clinicContent.ms.stages.map(([title, text], i) => (
            <article
              key={title}
              className="rounded-3xl border border-slate-200 p-5"
            >
              <h2 className="mb-3 text-xl font-semibold">{title}</h2>
              <p className="mb-5 leading-7 text-slate-600">{text}</p>
              {screens[i] && (
                <a href={screens[i].src} target="_blank" rel="noopener">
                  <Image
                    src={screens[i]}
                    sizes="(min-width:768px) 510px, 90vw"
                    alt={title + " · contoh rekaan dalam tab baharu"}
                    className="w-full rounded-lg border border-slate-200"
                  />
                </a>
              )}
            </article>
          ))}
        </div>
        <p className="mt-4 text-sm text-slate-600">
          Skrin contoh menggunakan data rekaan. Pilih imej untuk membesarkannya.
        </p>
        <h2 className="my-8 text-2xl font-semibold">Operasi klinik</h2>
        <div className="grid gap-7 sm:grid-cols-2">
          {clinicContent.ms.extras.map(([title, text]) => (
            <section key={title}>
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-2 leading-7 text-slate-600">{text}</p>
            </section>
          ))}
        </div>
        <Link
          className="mt-9 inline-block text-blue-700 underline"
          href="/ms/sistem-pengurusan-klinik"
        >
          Semak keperluan klinik dan soalan lazim →
        </Link>
      </div>
    </MarketingShell>
  );
}
