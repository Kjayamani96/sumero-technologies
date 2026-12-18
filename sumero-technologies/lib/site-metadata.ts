import type { Metadata } from "next";
export const siteMetadata: Metadata = {
  metadataBase: new URL("https://sumerotech.com"),
  title: {
    default: "Sumero Technologies",
    template: "%s | Sumero Technologies",
  },
  description: "Malaysian software company behind HealthOS and BizOS.",
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: { "msvalidate.01": "B84BEAE71C065B4570834CF9855A7875" },
  },
  openGraph: {
    title: "Sumero Technologies | HealthOS and BizOS",
    description: "Malaysian software for private clinics and businesses.",
    siteName: "Sumero Technologies",
    type: "website",
    images: [
      {
        url: "/social/company.png",
        width: 1200,
        height: 630,
        alt: "Sumero Technologies",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sumero Technologies | HealthOS and BizOS",
    images: ["/social/company.png"],
  },
  icons: {
    icon: "/brand/sumero-favicon.png",
    apple: "/brand/sumero-favicon.png",
  },
};
