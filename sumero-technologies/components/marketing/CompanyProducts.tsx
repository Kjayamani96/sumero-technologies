import { BIZOS_TRIAL_URL } from "@/lib/workspace";
import Link from "next/link";

const products = [
  {
    name: "HealthOS",
    category: "Clinic management",
    slug: "sumero-healthos",
    body: "Follow a patient visit from registration and consultation to dispensing, payment and follow-up.",
  },
  {
    name: "BizOS",
    category: "Business management",
    slug: "sumero-bizos",
    body: "Keep customer records, prepare quotations, issue invoices and see which payments are still outstanding.",
  },
];

export const bizEnquiry = "/contact?topic=bizos";

export function CompanyProducts({ ms = false }: { ms?: boolean }) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {products.map(({ name, category, slug, body }) => {
        const clinic = name === "HealthOS";
        return (
          <article
            key={name}
            className={`flex min-w-0 flex-col rounded-3xl border p-6 sm:p-9 ${clinic ? "border-teal-200 bg-gradient-to-br from-teal-50 to-white text-teal-800" : "border-blue-200 bg-gradient-to-br from-blue-50 to-white text-blue-800"}`}
          >
            <div className="flex items-center gap-4">
              <div
                className={`rounded-2xl p-3 text-white shadow-sm ${clinic ? "bg-teal-600" : "bg-blue-600"}`}
              >
                <svg
                  width="30"
                  height="30"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {clinic ? (
                    <path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z" />
                  ) : (
                    <path d="M3 20h18M5 16v-4m7 4V8m7 8V4" />
                  )}
                </svg>
              </div>
              <div>
                <p className="text-xs font-semibold tracking-wide">
                  {ms
                    ? clinic
                      ? "Pengurusan klinik"
                      : "Pengurusan perniagaan"
                    : category}
                </p>
                <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
                  {name}
                </h2>
              </div>
            </div>
            <p className="my-6 max-w-md flex-1 leading-7 text-slate-600">
              {ms
                ? clinic
                  ? "Urus lawatan pesakit daripada pendaftaran dan konsultasi hingga pendispensan ubat, pembayaran dan susulan."
                  : "Simpan rekod pelanggan, sediakan sebut harga, keluarkan invois dan semak bayaran tertunggak."
                : body}
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-semibold">
              <Link
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#0b1939] px-5 text-white hover:bg-blue-700"
                href={ms ? "/ms/produk/" + slug : `/products/${slug}`}
              >
                {ms ? "Terokai" : "Explore"} {name}
                <span aria-hidden>→</span>
              </Link>
              {clinic ? (
                <>
                  <Link
                    className="hover:underline"
                    data-home-action="demo"
                    href={ms ? "/ms/hubungi" : "/contact"}
                  >
                    {ms ? "Tempah demo" : "Book a demo"}
                  </Link>
                  <Link
                    className="hover:underline"
                    data-home-action="pricing"
                    href={ms ? "/ms/harga" : "/pricing"}
                  >
                    {ms ? "Harga" : "Pricing"}
                  </Link>
                </>
              ) : (
                <>
                  <a
                    href={BIZOS_TRIAL_URL}
                    data-bizos-trial="card"
                    className="inline-flex min-h-11 items-center text-blue-800 underline underline-offset-4"
                  >
                    {ms ? "Cuba percuma 14 hari" : "Start a 14-day free trial"}{" "}
                    →
                  </a>
                  <Link
                    className="hover:underline"
                    href={ms ? "/ms/hubungi?topic=bizos" : bizEnquiry}
                  >
                    {ms ? "Tanya tentang BizOS" : "Enquire about BizOS"} →
                  </Link>
                  <p className="w-full text-xs leading-5 font-normal text-slate-600">
                    {ms
                      ? "Percubaan untuk pemilik baharu. Gunakan data rekaan sahaja. Kad tidak diperlukan."
                      : "Pilot for new owners. Use fictional data only. No card required."}
                  </p>
                </>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
