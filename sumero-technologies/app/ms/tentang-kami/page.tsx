import { PAGE_PAIRS, pageMetadata } from "@/lib/seo";
import { MarketingShell } from "@/components/marketing/MarketingShell";
import Link from "next/link";
import { BusinessContact } from "@/components/marketing/BusinessContact";
export const metadata = pageMetadata({
  locale: "ms",
  path: PAGE_PAIRS.about.ms,
  alternates: PAGE_PAIRS.about,
  title: "Tentang Sumero Technologies | Syarikat perisian Malaysia",
  description:
    "Kenali pembangun HealthOS dan BizOS di Selama, Perak. Lihat misi, produk dan maklumat hubungan kami.",
});
export default function Page() {
  return (
    <MarketingShell locale="ms">
      <section className="bg-gradient-to-br from-[#07142f] to-[#123a79] text-white">
        <div className="mx-auto max-w-6xl px-5 py-16 lg:py-24">
          <p className="text-sm font-semibold uppercase tracking-widest text-cyan-200">
            Tentang kami
          </p>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-6xl">
            Sumero Technologies
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">
            Kami membangunkan perisian di Malaysia. HealthOS membantu klinik
            swasta mengurus lawatan pesakit. BizOS membantu perniagaan kecil
            mengurus jualan, invois dan bayaran.
          </p>
          <Link
            className="mt-8 inline-block rounded-full bg-cyan-300 px-6 py-4 text-sm font-semibold text-slate-950 hover:bg-cyan-200"
            href="/ms/produk"
          >
            Terokai produk kami →
          </Link>
        </div>
      </section>
      <div className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-10 md:grid-cols-2">
          {[
            [
              "Misi kami",
              "Kami mahu mengurangkan masa yang dihabiskan untuk menaip semula butiran dan mendapatkan perkembangan terkini. Perisian kami menyimpan rekod berkaitan bersama supaya tugas mudah diserahkan kepada rakan sekerja.",
            ],
            [
              "Visi kami",
              "Kami mahu pasukan kecil di Malaysia dapat menjejaki kerja dari perbualan pertama dengan pesakit atau pelanggan hingga tindakan susulan terakhir.",
            ],
          ].map(([title, body]) => (
            <section key={title} className="border-t-2 border-teal-500 pt-6">
              <h2 className="text-2xl font-semibold">{title}</h2>
              <p className="mt-4 leading-7 text-slate-600">{body}</p>
            </section>
          ))}
        </div>
        <section className="mt-12 rounded-3xl bg-blue-50 p-7 sm:p-10">
          <h2 className="text-2xl font-semibold">
            Cara kami mereka bentuk produk
          </h2>
          <p className="my-5 max-w-3xl leading-7 text-slate-700">
            Kami meneliti tugas harian dan mengenal pasti siapa yang memerlukan
            maklumat seterusnya. Dalam HealthOS, doktor boleh melihat lawatan
            yang didaftarkan di kaunter. Dalam BizOS, pasukan jualan boleh
            menukar sebut harga yang diterima kepada invois tanpa menaip semula
            butiran.
          </p>
          <Link
            className="font-semibold text-blue-700 hover:underline"
            href="/ms/hubungi?topic=general"
          >
            Hubungi Sumero Technologies →
          </Link>
        </section>
        <BusinessContact ms />
      </div>
    </MarketingShell>
  );
}
