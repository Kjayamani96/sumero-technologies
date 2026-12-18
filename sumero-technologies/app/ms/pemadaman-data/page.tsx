import { PAGE_PAIRS, pageMetadata } from "@/lib/seo";
import { MarketingShell } from "@/components/marketing/MarketingShell";
import Link from "next/link";
const sections = [
  [
    "Data pertanyaan laman web",
    "Untuk memadamkan rekod borang pertanyaan atau demo di sumerotech.com, e-mel support@sumerotech.com dengan subjek “Data deletion request”. Sertakan alamat e-mel atau nombor telefon yang digunakan dalam borang. Kami memproses permintaan yang sah dalam tempoh munasabah, tertakluk pada kewajipan penyimpanan di sisi undang-undang.",
  ],
  [
    "Data ruang kerja klinik HealthOS",
    "Klinik pelanggan atau kumpulan klinik mengawal data pesakit dan operasi dalam ruang kerja HealthOS sebenar. Pemadaman atau eksport diuruskan melalui wakil sah pelanggan mengikut perjanjian pelanggan.",
    "Kakitangan yang diberi kuasa boleh mengarkibkan dan memulihkan profil pesakit. Hanya pemilik boleh memadamkan rekod pesakit secara kekal. Pemilik klinik yang diberi kuasa boleh memohon penutupan akaun dan pemadaman data melalui sokongan Sumero atau support@sumerotech.com. Kami mungkin perlu mengesahkan kuasa pemohon. Sesetengah rekod boleh disimpan bagi memenuhi undang-undang, keperluan keselamatan atau penyelesaian pertikaian yang sah.",
  ],
  [
    "Batasan permintaan",
    "Permintaan ini tidak memadamkan semua salinan sandaran secara automatik serta-merta, mengetepikan kewajipan penyimpanan berkanun atau menggantikan tanggungjawab klinik kepada pesakit di bawah undang-undang privasi yang terpakai.",
  ],
];
const links = [
  ["Dasar privasi", "/ms/privasi"],
  ["Terma penggunaan", "/ms/terma"],
  ["Keselamatan HealthOS", "/ms/keselamatan"],
];
export const metadata = pageMetadata({
  locale: "ms",
  path: PAGE_PAIRS.datadeletion.ms,
  alternates: PAGE_PAIRS.datadeletion,
  title: "Pemadaman data | Sumero Technologies",
  description:
    "Cara meminta pemadaman rekod pertanyaan laman web dan data ruang kerja klinik HealthOS.",
});
export default function Page() {
  return (
    <MarketingShell locale="ms">
      <article className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
        <p className="eyebrow">Sumero Technologies</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight">
          Pemadaman data
        </h1>
        <p className="mt-4 text-slate-600">
          Kemas kini terakhir pada 4 November 2026
        </p>
        {sections.map(([heading, ...paragraphs]) => (
          <section
            className="mt-9"
            key={heading}
            id={heading.startsWith("Langganan") ? "billing" : undefined}
          >
            <h2 className="text-xl font-semibold">{heading}</h2>
            {paragraphs.map((body) => (
              <p key={body} className="mt-3 leading-7 text-slate-700">
                {body
                  .split(/((?:contact|support)@sumerotech\.com)/)
                  .map((part, i) =>
                    part.endsWith("@sumerotech.com") ? (
                      <a
                        key={i}
                        href={"mailto:" + part}
                        className="break-words text-blue-700 underline"
                      >
                        {part}
                      </a>
                    ) : (
                      part
                    ),
                  )}
              </p>
            ))}
          </section>
        ))}
        <nav className="mt-10 flex flex-wrap gap-5 border-t border-slate-200 pt-6 text-blue-700 underline">
          {links.map(([name, href]) => (
            <Link key={name} href={href}>
              {name}
            </Link>
          ))}
        </nav>
      </article>
    </MarketingShell>
  );
}
