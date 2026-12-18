// Only fixed labels cross the wire. Never pass form data, URLs or IDs.
export const events = [
  "home_view", "product_view", "bizos_view", "pricing_view", "contact_view", "contact_ms_view",
  "annual_selected", "monthly_selected", "professional_demo_clicked",
  "multi_branch_demo_clicked", "founding_clinic_clicked", "home_demo_clicked",
  "home_pricing_clicked", "enquiry_submitted", "enquiry_ms_submitted",
] as const;
type Metric = (typeof events)[number];

export function track(event: Metric) {
  if (navigator.doNotTrack === "1" ||
      ("globalPrivacyControl" in navigator && navigator.globalPrivacyControl)) return;
  void fetch("/api/metrics", {
    method: "POST",
    headers: { "X-Sumero-Event": event },
    credentials: "omit",
    referrerPolicy: "no-referrer",
    keepalive: true,
  }).catch(() => undefined);
}
