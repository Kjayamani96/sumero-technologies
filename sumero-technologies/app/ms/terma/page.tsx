import { PAGE_PAIRS, pageMetadata } from "@/lib/seo";
import { MarketingShell } from "@/components/marketing/MarketingShell";
import Link from "next/link";
const sections = [
  [
    "1. Tentang kami",
    "Sumero Technologies (“Sumero” atau “kami”) mengendalikan laman web ini. Sumero HealthOS dan Sumero BizOS ialah produk perisian kami. Terma ini terpakai pada laman web awam dan borang pertanyaan yang berkaitan.",
  ],
  [
    "2. Maklumat laman web",
    "Laman ini menyediakan maklumat umum tentang Sumero Technologies, HealthOS dan BizOS. Penerangan produk, harga dan ciri boleh berubah. Langganan berbayar atau pelaksanaan sistem tertakluk pada perjanjian komersial yang ditandatangani.",
  ],
  [
    "Langganan, pembatalan dan permohonan bayaran balik",
    "Permintaan demo atau pertanyaan mengenai percubaan tidak memulakan langganan berbayar. Laman ini tidak mengumpulkan butiran pembayaran. Semak tempoh bil, tarikh pembaharuan, syarat pembatalan dan kelayakan bayaran balik dalam perjanjian langganan anda.",
    "Untuk pertanyaan caj, pembatalan atau bayaran balik, e-mel contact@sumerotech.com dengan nama klinik atau perniagaan dan rujukan invois jika ada. Jangan sertakan butiran kad, kata laluan atau maklumat pesakit.",
  ],
  [
    "3. Nasihat profesional",
    "Kandungan laman ini bukan nasihat perubatan, undang-undang, perakaunan atau kawal selia. Klinik bertanggungjawab terhadap kewajipan klinikal, pekerjaan dan pematuhan masing-masing.",
  ],
  [
    "4. Pertanyaan dan demo",
    "Penghantaran borang tidak mewujudkan kontrak perkhidmatan perisian. Kami boleh menggunakan butiran yang diberikan untuk menghubungi anda tentang pertanyaan tersebut. Anda tidak dilanggan secara automatik untuk mesej pemasaran lain.",
  ],
  [
    "5. Penggunaan yang dibenarkan",
    "Dilarang menyalahgunakan laman ini, cuba mengakses sistem atau akaun tanpa kebenaran atau menghantar kandungan palsu atau kesat melalui borang kami.",
  ],
  [
    "6. Harta intelek",
    "Kandungan, penjenamaan dan bahan perisian kekal milik Sumero Technologies atau pemberi lesennya. Anda memerlukan kebenaran untuk menyalin atau menggunakannya semula bagi tujuan komersial.",
  ],
  [
    "7. Had liabiliti",
    "Setakat yang dibenarkan oleh undang-undang, Sumero tidak bertanggungjawab atas kerugian akibat bergantung semata-mata pada kandungan laman awam ini. Liabiliti perkhidmatan berbayar ditetapkan dalam perjanjian pelanggan yang berkenaan.",
  ],
  [
    "8. Perubahan",
    "Kami boleh mengemas kini terma ini dari semasa ke semasa. Versi yang diterbitkan di sini ialah versi semasa untuk penggunaan laman ini.",
  ],
  [
    "9. Hubungi kami",
    "E-mel contact@sumerotech.com jika anda mempunyai pertanyaan mengenai terma ini.",
  ],
];
const links = [
  ["Dasar privasi", "/ms/privasi"],
  ["Pemadaman data", "/ms/pemadaman-data"],
];
export const metadata = pageMetadata({
  locale: "ms",
  path: PAGE_PAIRS.terms.ms,
  alternates: PAGE_PAIRS.terms,
  title: "Terma penggunaan | Sumero Technologies",
  description:
    "Terma penggunaan laman web Sumero Technologies, borang pertanyaan, demo dan maklumat langganan.",
});
export default function Page() {
  return (
    <MarketingShell locale="ms">
      <article className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
        <p className="eyebrow">Sumero Technologies</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight">
          Terma penggunaan
        </h1>
        <p className="mt-4 text-slate-600">
          Kemas kini terakhir pada 18 Disember 2026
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
