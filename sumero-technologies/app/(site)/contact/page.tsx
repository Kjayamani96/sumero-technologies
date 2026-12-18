import { EnquiryPage } from "@/components/marketing/EnquiryPage";
import { pageMetadata, CONTACT_PAGES } from "@/lib/seo";
export const metadata = pageMetadata({
  title: "Contact Sumero Technologies | HealthOS and BizOS Enquiries",
  description:
    "Book a HealthOS demo, enquire about BizOS or contact Sumero Technologies in Malaysia for company and product information.",
  path: CONTACT_PAGES.en,
  alternates: CONTACT_PAGES,
});
export default function Page() {
  return <EnquiryPage />;
}
