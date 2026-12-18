// Local integration checks only. Do not generate events on the live website.
import assert from "node:assert/strict";
const { origin, hostname } = new URL(process.env.PREVIEW_URL || "http://localhost:3000");
assert.ok(["localhost", "127.0.0.1"].includes(hostname));
async function send(event, source = origin) {
  const response = await fetch(origin + "/api/metrics", {
    method: "POST",
    headers: { Origin: source, "X-Sumero-Event": event },
    redirect: "error",
  });
  return response.status;
}
for (const event of ["home_view","home_ms_view","bizos_trial_clicked","bizos_enquiry","general_enquiry", "pricing_view", "professional_demo_clicked", "enquiry_submitted", "enquiry_ms_submitted"])
  assert.equal(await send(event), 204, event);
assert.equal(await send("unrecognized"), 400);
assert.equal(await send("pricing_view", "https://example.org"), 400);
console.log("Local metrics checks passed.");
