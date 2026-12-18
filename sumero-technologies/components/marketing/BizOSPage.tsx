import Image from "next/image";
import Link from "next/link";

import { bizEnquiry } from "@/components/marketing/CompanyProducts";
import { MarketingShell } from "@/components/marketing/MarketingShell";
import dashboard from "@/public/marketing/bizos/desktop.png";
import sales from "@/public/marketing/bizos/business-intelligence.png";
import ageing from "@/public/marketing/bizos/mobile-ageing.png";

import { BIZOS_TRIAL_URL as trial } from "@/lib/workspace";
import { PAGE_PAIRS, SITE_URL, jsonLd } from "@/lib/seo";
const primary =
  "inline-flex items-center justify-center rounded-full bg-cyan-300 px-6 py-3.5 text-sm font-bold text-[#07142f] transition-colors hover:bg-cyan-200";
const heading = "text-3xl font-semibold tracking-tight sm:text-4xl";
const wrap = "mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-20";

const englishFeatures = [
  [
    "Customers & quotations",
    "Keep customer details with each quote. List the work and prices, then turn an accepted quote into an invoice without retyping it.",
  ],
  [
    "Jobs & materials",
    "Schedule site visits, assign team members and record materials used. Review photos of completed work before you close the job.",
  ],
  [
    "Purchasing & stock",
    "Raise a purchase request, review approvals and match orders to deliveries. Track stock movements between warehouses.",
  ],
  [
    "People & approvals",
    "Plan shifts, review leave requests and approve expenses so you can see who is available for the next job.",
  ],
  [
    "Invoices & receipts",
    "Record payments against invoices, issue receipts and see which customers still owe money.",
  ],
  [
    "Sales & cash flow",
    "Compare invoiced sales with cash received. Review monthly trends and upcoming payments before planning purchases.",
  ],
];

const plans = [
  {
    name: "Starter",
    monthly: 49,
    users: 2,
    storage: 1,
    bm: "Jualan dan pembelian",
    scope: "Sales and purchasing",
  },
  {
    name: "Business",
    monthly: 99,
    users: 5,
    storage: 5,
    bm: "Semua ciri Starter serta automasi dan laporan",
    scope: "Everything in Starter, plus automation and reporting",
  },
  {
    name: "Pro",
    monthly: 199,
    users: 15,
    storage: 20,
    bm: "Semua ciri Business serta perakaunan lanjutan",
    scope: "Everything in Business, plus advanced accounting",
  },
];

const malayFeatures = [
  [
    "Pelanggan dan sebut harga",
    "Simpan butiran pelanggan bersama sebut harga. Senaraikan kerja dan kos, kemudian tukar sebut harga yang diterima kepada invois tanpa menaip semula.",
  ],
  [
    "Kerja dan bahan",
    "Jadualkan lawatan tapak, agihkan tugas dan catat bahan yang digunakan. Semak foto hasil kerja sebelum menutup tugasan.",
  ],
  [
    "Pembelian dan stok",
    "Mohon pembelian, semak kelulusan dan padankan pesanan dengan penghantaran. Jejaki pergerakan stok antara gudang.",
  ],
  [
    "Kakitangan dan kelulusan",
    "Rancang syif, semak permohonan cuti dan luluskan tuntutan perbelanjaan. Lihat siapa yang boleh menerima tugasan seterusnya.",
  ],
  [
    "Invois dan resit",
    "Catat bayaran bagi setiap invois, keluarkan resit dan kenal pasti pelanggan yang masih mempunyai baki tertunggak.",
  ],
  [
    "Jualan dan aliran tunai",
    "Bandingkan nilai invois dengan bayaran yang diterima. Semak trend bulanan dan bayaran akan datang sebelum merancang pembelian.",
  ],
];
const faq = {
  en: [
    [
      "Who can try BizOS?",
      "New business owners can create a trial workspace without a payment card. Existing users can sign in to their BizOS workspace.",
    ],
    [
      "When does the 14-day trial start?",
      "Day one is the day you create your first company, based on Malaysia time. Verify your email in the same browser you used to register.",
    ],
    [
      "Can I use my own customer records?",
      "Use fictional data only. Try creating a sample quote, converting it into an invoice and recording a simulated payment. Live messaging and tax submissions are outside the pilot.",
    ],
    [
      "Will I be charged when the trial ends?",
      "No. The trial ends without an automatic upgrade or charge. The prices shown are proposals. Contact Sumero before relying on the pilot for daily operations.",
    ],
    [
      "What is the difference between BizOS and HealthOS?",
      "BizOS helps small businesses track jobs, purchases and customer payments. HealthOS helps clinics manage patient visits, consultations and dispensing. Each product has its own sign-in.",
    ],
  ],
  ms: [
    [
      "Siapa yang boleh mencuba BizOS?",
      "Pemilik perniagaan baharu boleh membuka ruang kerja percubaan tanpa kad bayaran. Pengguna sedia ada boleh log masuk ke ruang kerja BizOS mereka.",
    ],
    [
      "Bilakah percubaan 14 hari bermula?",
      "Hari pertama dikira pada tarikh anda mencipta syarikat pertama mengikut waktu Malaysia. Sahkan e-mel menggunakan pelayar yang sama semasa mendaftar.",
    ],
    [
      "Bolehkah saya menggunakan rekod pelanggan sebenar?",
      "Gunakan data rekaan sahaja. Cuba sediakan sebut harga, tukar kepada invois dan rekodkan simulasi bayaran. Penghantaran mesej sebenar dan penyerahan cukai tidak disediakan dalam program rintis.",
    ],
    [
      "Adakah saya akan dikenakan bayaran selepas percubaan tamat?",
      "Tidak. Tiada caj atau naik taraf automatik. Harga yang dipaparkan ialah harga cadangan. Hubungi Sumero sebelum menggunakan sistem rintis untuk operasi harian.",
    ],
    [
      "Apakah perbezaan antara BizOS dengan HealthOS?",
      "BizOS membantu perniagaan kecil mengurus kerja, pembelian dan bayaran pelanggan. HealthOS membantu klinik mengurus lawatan pesakit, konsultasi dan pendispensan ubat. Setiap produk mempunyai pautan log masuk sendiri.",
    ],
  ],
};
export function BizOSPage({ ms = false }: { ms?: boolean }) {
  const locale = ms ? "ms" : "en";
  const features = ms ? malayFeatures : englishFeatures;
  const questions = faq[locale];
  const t = (en: string, bm: string) => (ms ? bm : en);
  const url = SITE_URL + PAGE_PAIRS.bizos[locale];
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": SITE_URL + PAGE_PAIRS.bizos.en + "#software",
        name: "Sumero BizOS",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        url,
        publisher: { "@id": SITE_URL + "/#organization" },
        featureList: features.map(([title]) => title),
      },
      {
        "@type": "FAQPage",
        "@id": url + "#faq",
        inLanguage: ms ? "ms-MY" : "en-MY",
        mainEntity: questions.map(([name, text]) => ({
          "@type": "Question",
          name,
          acceptedAnswer: { "@type": "Answer", text },
        })),
      },
    ],
  };
  return (
    <MarketingShell locale={locale}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(graph) }}
      />
      <section className="bg-linear-to-br from-[#07142f] via-[#0c2656] to-[#12438c] text-white">
        <div
          className={wrap + " grid items-center gap-10 lg:grid-cols-[5fr_6fr]"}
        >
          <div>
            <Link
              href={PAGE_PAIRS.products[locale]}
              className="text-sm font-medium text-cyan-200 hover:underline"
            >
              {t("← All products", "← Semua produk")}
            </Link>
            <h1 className="mt-7 text-4xl font-semibold tracking-tight sm:text-6xl lg:text-5xl xl:text-6xl">
              Sumero BizOS
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-blue-100">
              {t(
                "Take a job from quotation to final payment. Malaysian small businesses can schedule teams, track materials and follow up on unpaid invoices in one workspace.",
                "Urus kerja daripada sebut harga hingga bayaran akhir. Perniagaan kecil di Malaysia boleh menjadualkan tugasan, menjejaki bahan dan menyemak invois tertunggak dalam satu ruang kerja.",
              )}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <a data-bizos-trial="product" href={trial} className={primary}>
                {t(
                  "Start a 14-day free trial →",
                  "Cuba percuma selama 14 hari →",
                )}
              </a>
              <a
                href="#pricing"
                className="py-2 text-sm font-semibold underline underline-offset-4"
              >
                {t("Compare plans", "Bandingkan pelan")}
              </a>
            </div>
            <p className="mt-5 text-sm leading-6 text-blue-100">
              {t(
                "Pilot for new owners · No card required · No automatic charges",
                "Program rintis untuk pemilik baharu · Tanpa kad · Tiada caj automatik",
              )}
              <br />
              {t(
                "Use fictional business and customer data only.",
                "Gunakan data perniagaan dan pelanggan rekaan sahaja.",
              )}
            </p>
          </div>
          <a
            href={dashboard.src}
            target="_blank"
            rel="noopener"
            className="block min-w-0 rounded-2xl bg-white/10 p-2 shadow-2xl ring-1 ring-white/20"
          >
            <Image
              src={dashboard}
              alt={t(
                "BizOS demo dashboard with fictional sales, collections and pending orders. Open full size in a new tab.",
                "Papan pemuka demo BizOS dengan data rekaan jualan, kutipan dan pesanan. Buka saiz penuh dalam tab baharu.",
              )}
              sizes="(min-width: 1024px) 620px, 95vw"
              loading="eager"
              className="w-full rounded-xl"
            />
          </a>
        </div>
      </section>

      <section className={wrap}>
        <h2 className={heading}>
          {t(
            "What your team can do in BizOS",
            "Cara pasukan anda menggunakan BizOS",
          )}
        </h2>
        <div className="mt-9 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(([title, body], i) => (
            <article key={title} className="border-t border-blue-200 pt-5">
              <span className="text-sm font-semibold text-blue-700" aria-hidden>
                0{i + 1}
              </span>
              <h3 className="mt-2 text-xl font-semibold">{title}</h3>
              <p className="mt-2 leading-7 text-slate-600">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-slate-50">
        <div
          className={wrap + " grid items-center gap-10 lg:grid-cols-[2fr_3fr]"}
        >
          <div>
            <h2 className={heading}>
              {t(
                "Which invoices need a follow-up?",
                "Invois mana yang perlu disusuli?",
              )}
            </h2>
            <p className="mt-5 leading-7 text-slate-600">
              {t(
                "Start with the sales report to see how much you invoiced and collected this month. Open the ageing report on your phone to find the oldest unpaid balances before calling a customer.",
                "Semak laporan jualan untuk melihat nilai invois dan kutipan bulan ini. Sebelum menghubungi pelanggan, buka laporan pengumuran hutang pada telefon untuk mengenal pasti baki yang paling lama tertunggak.",
              )}
            </p>
            <p className="mt-4 text-sm text-slate-600">
              {t(
                "Select a demo screen to enlarge it. All records shown are fictional.",
                "Pilih skrin demo untuk membesarkannya. Semua rekod ialah rekaan.",
              )}
            </p>
          </div>
          <div className="grid grid-cols-[2fr_1fr] items-center gap-3 sm:gap-6">
            {(
              [
                [sales, t("Sales and cash flow", "Jualan dan aliran tunai")],
                [
                  ageing,
                  t("Mobile receivables", "Baki belum terima pada telefon"),
                ],
              ] as const
            ).map(([image, label]) => (
              <a
                key={label}
                href={image.src}
                target="_blank"
                rel="noopener"
                aria-label={
                  label +
                  t(
                    " full size (opens in a new tab)",
                    " saiz penuh (tab baharu)",
                  )
                }
              >
                <Image
                  src={image}
                  alt={label}
                  sizes="(min-width: 768px) 480px, 65vw"
                  className="mx-auto max-h-[480px] w-auto rounded-xl border border-slate-200 shadow-md"
                />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className={wrap}>
        <h2 className={heading}>
          {t("Compare BizOS plans", "Bandingkan pelan BizOS")}
        </h2>
        <p className="mt-4 max-w-2xl leading-7 text-slate-600">
          {t(
            "These are proposed prices per company in Malaysian ringgit. Annual pricing gives you 12 months for the price of 10. Plan features and limits may change before launch.",
            "Harga cadangan bagi setiap syarikat dalam ringgit Malaysia. Pelan tahunan menawarkan 12 bulan pada harga 10 bulan. Ciri dan had pelan mungkin berubah sebelum pelancaran.",
          )}
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {plans.map(({ name, monthly, users, storage, bm, scope }) => (
            <article
              key={name}
              className="rounded-3xl border border-blue-200 bg-linear-to-b from-blue-50 to-white p-6 lg:p-8"
            >
              <h3 className="text-xl font-semibold text-blue-800">{name}</h3>
              <p className="mt-5 text-slate-600">
                <strong className="text-4xl tracking-tight text-slate-950">{`RM${monthly}`}</strong>{" "}
                / {t("month", "bulan")}
              </p>
              <p className="mt-2 font-medium">{`RM${(monthly * 10).toLocaleString("en-MY")} / ${t("year", "tahun")}`}</p>
              <p className="mt-6 border-t border-blue-200 pt-5 font-semibold">
                {users} {t("users", "pengguna")} · {storage} GB{" "}
                {t("storage", "storan")}
              </p>
              <p className="mt-2 leading-7 text-slate-600">{ms ? bm : scope}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#0b1939] text-white">
        <div className={wrap + " grid gap-9 lg:grid-cols-2"}>
          <div>
            <h2 className={heading}>
              {t(
                "Try BizOS free for 14 days",
                "Cuba BizOS percuma selama 14 hari",
              )}
            </h2>
            <p className="mt-4 max-w-lg leading-7 text-blue-100">
              {t(
                "Use fictional records only during the pilot. Payments are simulated. Live messages and tax submissions are unavailable.",
                "Gunakan rekod rekaan sahaja semasa program rintis. Bayaran hanyalah simulasi. Penghantaran mesej sebenar dan penyerahan cukai tidak tersedia.",
              )}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-5">
              <a className={primary} data-bizos-trial="product" href={trial}>
                {t("Choose a trial plan →", "Pilih pelan percubaan →")}
              </a>
              <Link
                href={ms ? "/ms/hubungi?topic=bizos" : bizEnquiry}
                className="py-2 text-sm font-semibold underline underline-offset-4"
              >
                {t("Ask about BizOS", "Tanya tentang BizOS")}
              </Link>
            </div>
          </div>
          <ol className="list-decimal space-y-4 pl-5 leading-7 text-blue-100 marker:font-bold marker:text-cyan-300">
            <li className="pl-2">
              {t(
                "Choose a plan on the BizOS site, create a new owner account and verify your email in the same browser.",
                "Pilih pelan di laman BizOS, daftar akaun pemilik baharu dan sahkan e-mel dalam pelayar yang sama.",
              )}
            </li>
            <li className="pl-2">
              {t(
                "Create your first demo company. That date counts as day one in Malaysia time.",
                "Cipta syarikat demo pertama anda. Tarikh itu dikira sebagai hari pertama mengikut waktu Malaysia.",
              )}
            </li>
            <li className="pl-2">
              {t(
                "Try a sample job from quote to receipt. The trial ends after 14 days without a charge or automatic upgrade.",
                "Cuba satu contoh kerja daripada sebut harga hingga resit. Percubaan tamat selepas 14 hari tanpa caj atau naik taraf automatik.",
              )}
            </li>
          </ol>
        </div>
      </section>
      <section className={wrap + " max-w-4xl"} id="faq">
        <h2 className={heading}>
          {t("BizOS questions", "Soalan lazim BizOS")}
        </h2>
        <div className="mt-7 divide-y divide-slate-200">
          {questions.map(([q, a]) => (
            <details key={q} className="group py-1">
              <summary className="cursor-pointer py-4 font-semibold text-slate-900 hover:text-blue-700">
                {q}
              </summary>
              <p className="pb-5 leading-7 text-slate-600">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </MarketingShell>
  );
}
