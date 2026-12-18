import { PAGE_PAIRS, pageMetadata } from "@/lib/seo";
import { MarketingShell } from "@/components/marketing/MarketingShell";
import Link from "next/link";
const sections = [
  [
    "Akses mengikut peranan",
    "Klinik menetapkan peranan dan kebenaran kakitangan untuk mengawal siapa yang boleh melihat atau mengurus maklumat pesakit dan operasi.",
  ],
  [
    "Sejarah audit",
    "Semak tindakan dan perubahan yang direkodkan, termasuk siapa yang melakukannya dan bila.",
  ],
  [
    "Privasi pada skrin bersama",
    "Paparan yang menyembunyikan butiran tertentu membantu mengehadkan pendedahan maklumat sensitif pesakit di ruang kerja bersama.",
  ],
  [
    "Arkib, pemulihan dan pemadaman",
    "Kakitangan yang diberi kuasa boleh mengarkibkan dan memulihkan profil pesakit. Hanya pemilik boleh memadamkan rekod pesakit secara kekal.",
    "Bincangkan peranan, keperluan akses dan prosedur klinik semasa persediaan sistem.",
  ],
];
const links = [
  ["Kembali ke HealthOS", "/ms/produk/sumero-healthos"],
  ["Dasar privasi", "/ms/privasi"],
  ["Pemadaman data", "/ms/pemadaman-data"],
];
export const metadata = pageMetadata({
  locale: "ms",
  path: PAGE_PAIRS.security.ms,
  alternates: PAGE_PAIRS.security,
  title: "Keselamatan dan akses HealthOS | Sumero Technologies",
  description:
    "Ketahui cara klinik mengurus kebenaran kakitangan, sejarah audit dan privasi pesakit dalam HealthOS.",
});
export default function Page() {
  return (
    <MarketingShell locale="ms">
      <article className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
        <p className="eyebrow">Sumero Technologies</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight">
          Keselamatan dan akses HealthOS
        </h1>
        <p className="mt-4 text-slate-600">
          HealthOS membantu klinik swasta mengawal akses kepada maklumat
          sensitif dalam operasi harian.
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
