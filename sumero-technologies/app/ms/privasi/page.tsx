import { PAGE_PAIRS, pageMetadata } from "@/lib/seo";
import { MarketingShell } from "@/components/marketing/MarketingShell";
import Link from "next/link";
const sections = [
  [
    "1. Skop",
    "Dasar ini menerangkan cara Sumero Technologies (“Sumero”) mengurus data peribadi yang dikumpulkan melalui sumerotech.com dan borang pertanyaan syarikat, HealthOS dan BizOS. Perjanjian pelanggan terus mengawal pemprosesan data pesakit dalam ruang kerja HealthOS sebenar.",
  ],
  [
    "2. Data yang kami kumpulkan",
    "Borang pertanyaan atau demo boleh mengumpulkan nama, topik pertanyaan, nama klinik atau organisasi, e-mel kerja, nombor telefon, bilangan cawangan, keperluan utama, pelan yang diminati dan persetujuan untuk dihubungi. Anda boleh memilih sama ada untuk memberikan e-mel atau nombor telefon. Salah satu daripadanya diperlukan.",
    "Penyedia pengehosan dan e-mel kami boleh memproses log teknikal seperti alamat IP, jenis pelayar dan masa permintaan untuk mengendalikan laman dengan selamat.",
    "Kami menggunakan Vercel Web Analytics untuk mengukur paparan halaman, anggaran bilangan pelawat, sumber rujukan dan jenis peranti. Kami membuang rentetan pertanyaan dan fragmen daripada URL yang dijejaki. Kami mengira pilihan pelan, klik pada pautan percubaan BizOS dan demo serta pertanyaan yang berjaya dihantar melalui analitik dan log pengehosan. Label peristiwa adalah tetap dan tidak mengandungi jawapan borang, pengecam akaun atau parameter URL. Kami tidak menggunakan kuki analitik. Anda boleh memilih untuk tidak dijejaki melalui Do Not Track atau Global Privacy Control dalam pelayar anda.",
  ],
  [
    "3. Penggunaan data pertanyaan",
    "Kami menggunakan data untuk menjawab pertanyaan, menyediakan demo, membincangkan pelan dan persediaan serta menyimpan rekod perbincangan komersial. Apabila anda menghantar borang, anda membenarkan Sumero menghubungi anda tentang topik yang dipilih. Anda tidak dilanggan secara automatik untuk kempen pemasaran lain.",
  ],
  [
    "4. Perkongsian",
    "Kami boleh berkongsi butiran pertanyaan dengan penyedia perkhidmatan e-mel dan pengehosan yang tertakluk pada kewajipan kerahsiaan yang sesuai. Kami tidak menjual data peribadi.",
  ],
  [
    "5. Penyimpanan",
    "Kami menyimpan rekod selama diperlukan untuk mengurus hubungan perniagaan atau mengikut kehendak undang-undang. Selepas itu kami memadamkan data atau membuang maklumat pengenalan.",
  ],
  [
    "6. Data pesakit dalam HealthOS",
    "Data operasi dan pesakit setiap klinik diproses mengikut arahan dan perjanjian pelanggan. Klinik bertanggungjawab memastikan pengumpulan dan penggunaan maklumat pesakit mematuhi undang-undang Malaysia, termasuk Akta Perlindungan Data Peribadi 2010 jika terpakai.",
  ],
  [
    "7. Keselamatan",
    "Kami menggunakan langkah teknikal dan organisasi yang sesuai bagi sistem kendalian kami. Ringkasan keselamatan HealthOS tersedia di bawah. Kami hanya menyatakan pensijilan pematuhan pihak ketiga jika didokumenkan secara berasingan.",
  ],
  [
    "8. Permintaan anda",
    "Untuk meminta akses, pembetulan atau pemadaman data peribadi daripada pertanyaan laman web, e-mel support@sumerotech.com. Rujuk halaman pemadaman data untuk langkah berkaitan ruang kerja produk.",
  ],
  [
    "9. Hubungi kami",
    "Bagi pertanyaan privasi dan data laman web, hubungi Sumero Technologies melalui support@sumerotech.com.",
  ],
];
const links = [
  ["Keselamatan HealthOS", "/ms/keselamatan"],
  ["Pemadaman data", "/ms/pemadaman-data"],
  ["Terma penggunaan", "/ms/terma"],
];
export const metadata = pageMetadata({
  locale: "ms",
  path: PAGE_PAIRS.privacy.ms,
  alternates: PAGE_PAIRS.privacy,
  title: "Dasar privasi | Sumero Technologies",
  description:
    "Ketahui cara Sumero mengurus data peribadi melalui laman awam dan pertanyaan mengenai syarikat, HealthOS dan BizOS.",
});
export default function Page() {
  return (
    <MarketingShell locale="ms">
      <article className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
        <p className="eyebrow">Sumero Technologies</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight">
          Dasar privasi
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
