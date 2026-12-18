import { EnquiryPage } from "@/components/marketing/EnquiryPage";
import { pageMetadata, CONTACT_PAGES } from "@/lib/seo";
export const metadata = pageMetadata({
  title: "Hubungi Sumero Technologies | Pertanyaan HealthOS dan BizOS",
  description:
    "Tempah demo HealthOS, tanya tentang BizOS atau hubungi Sumero Technologies di Malaysia untuk maklumat syarikat dan produk.",
  path: CONTACT_PAGES.ms,
  locale: "ms",
  alternates: CONTACT_PAGES,
});
export default function Page() {
  return <EnquiryPage ms />;
}
