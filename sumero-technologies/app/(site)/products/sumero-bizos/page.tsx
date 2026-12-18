import { BizOSPage } from "@/components/marketing/BizOSPage";
import { PAGE_PAIRS, pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata({
  title: "Sumero BizOS | Features, Pricing & 14-Day Free Trial",
  description:
    "Explore BizOS for Malaysian SMEs. Manage quotes, jobs, purchasing and payments. Compare proposed plans from RM49/month and try the pilot free for 14 days.",
  path: "/products/sumero-bizos",
  alternates: PAGE_PAIRS.bizos,
});

export default function Page() {
  return <BizOSPage />;
}
