import { business } from "@/lib/company";
import { CONTACT_EMAIL } from "@/lib/contact";
import { Inter, Poppins } from "next/font/google";
import { SITE_URL, jsonLd } from "@/lib/seo";
import "@/app/globals.css";
import { WebsiteAnalytics } from "./WebsiteAnalytics";
import { SiteMetrics } from "./SiteMetrics";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  preload: false,
  display: "swap",
});

export function SiteDocument({
  children,
  lang = "en-MY",
}: Readonly<{
  children: React.ReactNode;
  lang?: string;
}>) {
  return (
    <html lang={lang}>
      <body
        className={`${inter.variable} ${poppins.variable} min-h-screen bg-white font-sans text-slate-950 antialiased`}
      >
        <script
          id="sumero-organization-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLd({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": `${SITE_URL}/#organization`,
                  name: "SUMERO TECHNOLOGIES",
                  sameAs: [
                    "https://www.instagram.com/sumerotech/",
                    "https://www.linkedin.com/company/sumero-technologies/",
                  ],
                  legalName: "SUMERO TECHNOLOGIES",
                  alternateName: "SUMERO Technologies",
                  url: SITE_URL,
                  logo: `${SITE_URL}/brand/sumero-technologies-horizontal.png`,
                  email: CONTACT_EMAIL,
                  telephone: business.phone,
                  identifier: {
                    "@type": "PropertyValue",
                    propertyID: "SSM",
                    value: business.registration,
                  },
                  address: {
                    "@type": "PostalAddress",
                    streetAddress: business.street,
                    addressLocality: business.city,
                    addressRegion: business.state,
                    postalCode: business.postcode,
                    addressCountry: "MY",
                  },
                  areaServed: { "@type": "Country", name: "Malaysia" },
                },
                {
                  "@type": "WebSite",
                  "@id": `${SITE_URL}/#website`,
                  name: "SUMERO Technologies",
                  alternateName: "Sumero",
                  url: SITE_URL,
                  publisher: { "@id": `${SITE_URL}/#organization` },
                  inLanguage: ["en-MY", "ms-MY"],
                },
              ],
            }),
          }}
        />
        {children}
        <SiteMetrics />
        <WebsiteAnalytics />
      </body>
    </html>
  );
}
