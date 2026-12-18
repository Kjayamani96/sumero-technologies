import { MarketingShell } from "./MarketingShell";
import { BIZOS_LOGIN_URL, HEALTHOS_LOGIN_URL } from "@/lib/workspace";

export function WorkspaceChooser({ locale }: { locale: "en" | "ms" }) {
  const ms = locale === "ms";
  const products = [
    {
      name: "HealthOS",
      url: HEALTHOS_LOGIN_URL,
      description: ms
        ? "Untuk doktor dan pasukan klinik."
        : "For doctors and clinic staff.",
    },
    {
      name: "BizOS",
      url: BIZOS_LOGIN_URL,
      description: ms
        ? "Untuk pemilik dan pasukan perniagaan."
        : "For business owners and their teams.",
    },
  ];
  return (
    <MarketingShell locale={locale}>
      <section className="mx-auto max-w-4xl px-5 py-16 md:py-24">
        <p className="text-sm font-semibold uppercase tracking-widest text-blue-700">
          Sumero Technologies
        </p>
        <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
          {ms ? "Log masuk ke ruang kerja anda" : "Sign in to your workspace"}
        </h1>
        <p className="mt-5 text-lg text-slate-600">
          {ms
            ? "Pilih produk yang anda gunakan untuk log masuk dengan akaun sedia ada."
            : "Choose the product you use to sign in with your existing account."}
        </p>
        <div className="mt-9 grid gap-5 sm:grid-cols-2">
          {products.map(({ name, url, description }) => (
            <a
              key={name}
              href={url}
              className="rounded-3xl border border-slate-200 p-7 shadow-sm transition hover:border-blue-600 focus-visible:outline-blue-700"
            >
              <h2 className="text-2xl font-semibold">{name}</h2>
              <p className="mt-3 text-slate-600">{description}</p>
              <p className="mt-8 font-semibold text-blue-700">
                {ms ? "Log masuk ke" : "Sign in to"} {name} →
              </p>
              <p className="mt-1 text-sm text-slate-500">
                {new URL(url).hostname}
              </p>
            </a>
          ))}
        </div>
      </section>
    </MarketingShell>
  );
}
