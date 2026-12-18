import { BizOSPage } from "@/components/marketing/BizOSPage";
import { PAGE_PAIRS, pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata({
  path: PAGE_PAIRS.bizos.ms,
  locale: "ms",
  alternates: PAGE_PAIRS.bizos,
  title: "Sumero BizOS | Ciri, harga dan percubaan percuma 14 hari",
  description:
    "Bandingkan pelan BizOS untuk perniagaan kecil di Malaysia daripada RM49 sebulan. Terokai sebut harga, invois, stok dan percubaan 14 hari tanpa kad.",
});
export default function Page() {
  return <BizOSPage ms />;
}
