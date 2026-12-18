import { events } from "@/lib/metrics";

export function POST(request: Request) {
  // Next.js may expose an internal bind address in request.url.
  const host = request.headers.get("host");
  const origin = request.headers.get("origin");
  const local = host && /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host);
  const expected = local ? `http://${host}` : `https://${host}`;
  const event = request.headers.get("X-Sumero-Event");
  if (!host || origin !== expected ||
      !events.some((allowed) => event === allowed)) {
    return new Response(null, { status: 400 });
  }
  console.info("sumero_site_event", event);
  return new Response(null, { status: 204 });
}
