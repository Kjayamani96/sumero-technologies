import { business } from "@/lib/company";
import { CONTACT_EMAIL } from "@/lib/contact";

export function BusinessContact({ ms = false }: { ms?: boolean }) {
  return (
    <address className="mt-6 space-y-2 border-t border-slate-200 pt-5 text-sm not-italic leading-6 text-slate-700">
      <p className="font-semibold text-slate-950">
        SUMERO TECHNOLOGIES · SSM {business.registration}
      </p>
      <p>
        {business.street},<br />
        {business.postcode} {business.city}, {business.state}, Malaysia
      </p>
      <div className="flex flex-wrap gap-x-6 gap-y-2 font-semibold text-blue-700">
        <a className="hover:underline" href={"tel:" + business.phone}>
          {business.phoneDisplay}
        </a>
        <a className="hover:underline" href={"mailto:" + CONTACT_EMAIL}>
          {CONTACT_EMAIL}
        </a>
      </div>
      <p>
        {ms ? "Sokongan produk" : "Product support"} ·{" "}
        <a
          className="text-blue-700 hover:underline"
          href="mailto:support@sumerotech.com"
        >
          support@sumerotech.com
        </a>
      </p>
    </address>
  );
}
