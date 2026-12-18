// Private report. Pipe only the event labels extracted from production logs.
// Never place the resulting HTML in public/ or commit it to the site.
import { readFileSync } from "node:fs";
const events = readFileSync(0, "utf8").trim().split(/\s+/);
const rows = [
  ["Homepage · English", "home_view"],
  ["Homepage · Malay", "home_ms_view"],
  ["HealthOS", "product_view"],
  ["BizOS", "bizos_view"],
  ["Pricing", "pricing_view"],
  ["Contact · English", "contact_view"],
  ["Contact · Malay", "contact_ms_view"],
  ["Home demo clicks", "home_demo_clicked"],
  ["Pricing clicks", "home_pricing_clicked"],
  ["Professional demos", "professional_demo_clicked"],
  ["Multi-Branch demos", "multi_branch_demo_clicked"],
  ["Founding rate clicks", "founding_clinic_clicked"],
  ["Annual selected", "annual_selected"],
  ["Monthly selected", "monthly_selected"],
  ["BizOS trial clicks", "bizos_trial_clicked"],
  ["HealthOS · English", "enquiry_submitted"],
  ["HealthOS · Malay", "enquiry_ms_submitted"],
  ["BizOS enquiries", "bizos_enquiry"],
  ["General enquiries", "general_enquiry"],
].map(([label, event]) => [label, events.filter((x) => x === event).length]);
const groups = [
  ["Selected page views", rows.slice(0, 7)],
  ["Plan and demo actions", rows.slice(7, 15)],
  ["Successful enquiries", rows.slice(15)],
];
const time = new Date().toLocaleString("en-MY", {
  timeZone: "Asia/Kuala_Lumpur",
});
console.log(`<!doctype html><html lang="en"><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>Sumero · Website activity</title>
<style>body{background:#f4f8fc;color:#112447;font:16px/1.5 system-ui;margin:auto;max-width:1180px;padding:5vw}header{background:#071b3b;color:white;padding:32px;border-radius:20px}b{color:#68efea;letter-spacing:.13em}h1{margin:.3em 0;font-size:clamp(30px,4vw,54px);letter-spacing:-.04em}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr));gap:18px;margin:24px 0}section{background:white;border:1px solid #d8e5ed;border-radius:16px;padding:22px}h2{font-size:18px;margin:0}strong{font-size:44px;color:#174dc6}em{float:right;font-style:normal}p{font-size:14px}i{display:block;background:#ebf1fa;margin-top:5px;border-radius:5px}span{display:block;height:6px;background:#097f83;border-radius:5px}footer{color:#4a5874}</style>
<header><b>SUMERO TECHNOLOGIES</b><h1>Website activity</h1>sumerotech.com · Previous 24 hours · Generated ${time} MYT</header>
<main>${groups.map(([heading, entries]) => `<section><h2>${heading}</h2><strong>${entries.reduce((a, r) => a + r[1], 0)}</strong>${entries.map(([label, n]) => `<p>${label}<em>${n}</em><i><span style="width:${(100 * n) / Math.max(1, ...entries.map((x) => x[1]))}%"></span></i></p>`).join("")}</section>`).join("")}</main>
<footer>Snapshot of available production logs. Includes QA activity and repeat views. Counts are events, not unique visitors. Logging began during the launch. Zero means no matching event in the retrieved records. Browser opt-outs and log retention can affect totals.</footer></html>`);
