// Read-only validation of rendered SEO and localization contracts. Never submits forms.
import assert from "node:assert/strict";
const origin = process.env.PREVIEW_URL || "http://localhost:3000";
const site = "https://sumerotech.com";
const pairs = [
  ["/clinic-management-system-malaysia", "/ms/sistem-pengurusan-klinik"],
  ["/contact", "/ms/hubungi"],
  ["/guides", "/ms/panduan"],
  [
    "/guides/clinic-software-cost-malaysia",
    "/ms/panduan/kos-sistem-pengurusan-klinik",
  ],
  [
    "/guides/clinic-software-migration-checklist",
    "/ms/panduan/senarai-semak-migrasi-sistem-klinik",
  ],
  [
    "/guides/healthos-clinic-workflow",
    "/ms/panduan/aliran-kerja-klinik-healthos",
  ],
];
const companyPairs = [
  ["/about", "/ms/tentang-kami"],
  ["/products", "/ms/produk"],
  ["/products/sumero-bizos", "/ms/produk/sumero-bizos"],
  ["/products/sumero-healthos", "/ms/produk/sumero-healthos"],
  ["/pricing", "/ms/harga"],
  ["/terms", "/ms/terma"],
  ["/privacy", "/ms/privasi"],
  ["/security", "/ms/keselamatan"],
  ["/data-deletion", "/ms/pemadaman-data"],
];
const allPairs = [...pairs, ...companyPairs, ["/", "/ms"]];
const paths = allPairs.flat();
const pages = new Map();
const titles = new Set();
for (const path of paths) {
  const response = await fetch(origin + path, {
    headers: { "User-Agent": "Googlebot" },
  });
  assert.equal(response.status, 200, path);
  const html = await response.text();
  pages.set(path, html);
  assert.doesNotMatch(html, /\bEssential\b/, `${path}: retired plan`);
  if (!path.endsWith("/sumero-bizos")) {
    assert.doesNotMatch(html, /RM199\b/, `${path}: retired HealthOS rate`);
  }
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  assert.ok(title, `${path}: title`);
  assert.ok(!titles.has(title), `${path}: duplicate title`);
  titles.add(title);
  assert.ok(
    html.match(/<html\b[^>]*\slang="([^"]+)"/i)?.[1] ===
      (path === "/ms" || path.startsWith("/ms/") ? "ms-MY" : "en-MY"),
    `${path}: document language`,
  );
  assert.ok(
    html.includes(`rel="canonical" href="${site}${path === "/" ? "" : path}"`),
    `${path}: self canonical`,
  );
  assert.ok(
    !/<meta name="robots" content="[^"]*noindex/.test(html),
    `${path}: indexable`,
  );
  assert.ok(html.includes('property="og:title"'), `${path}: social title`);
  for (const match of html.matchAll(
    /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g,
  ))
    JSON.parse(match[1]);
}
for (const [en, ms] of allPairs)
  for (const path of [en, ms]) {
    const html = pages.get(path);
    assert.ok(
      html.includes('href="' + (path === en ? ms : en) + '"'),
      path + " language switch",
    );
    assert.ok(html.includes("003833195-H"), path + " registration");
    assert.doesNotMatch(html, /hello@sumerotech\.com/i);
    for (const [language, target] of [
      ["en-MY", en],
      ["ms-MY", ms],
      ["x-default", en],
    ])
      assert.ok(
        new RegExp(
          `<link[^>]*hrefLang="${language}"[^>]*href="${site}${target === "/" ? "" : target}"`,
        ).test(html),
        `${path}: ${language} reciprocal alternate`,
      );
  }
for (const pair of pairs.slice(3)) {
  for (const path of pair) {
    const html = pages.get(path);
    const scripts = [
      ...html.matchAll(
        /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g,
      ),
    ].map((x) => JSON.parse(x[1]));
    const article = scripts
      .flatMap((x) => x["@graph"] || [x])
      .find((x) => x["@type"] === "Article");
    assert.ok(article, `${path}: attributed article`);
    assert.equal(article.author.name, "SUMERO Technologies");
    assert.equal(article.mainEntityOfPage["@id"], `${site}${path}#page`);
    const content = html.replace(/<script\b[\s\S]*?<\/script>/gi, "");
    const escapeHtml = (value) =>
      value
        .replaceAll("&", "&amp;")
        .replaceAll("'", "&#x27;")
        .replaceAll('"', "&quot;");
    for (const paragraph of article.articleBody.split("\n\n"))
      assert.ok(
        content.includes(escapeHtml(paragraph)),
        `${path}: article text matches visible HTML`,
      );
    assert.ok(content.includes("2026"), `${path}: visible review date`);
    assert.ok(
      content.includes(`href="${pair[path.startsWith("/ms/") ? 0 : 1]}"`),
      `${path}: visible counterpart link`,
    );
  }
}
const pricing = pages
  .get("/pricing")
  .replace(/<script\b[\s\S]*?<\/script>/gi, "")
  .replace(/<[^>]*>/g, "");
for (const text of [
  "Professional · one branch",
  "RM129/month or RM1,290/year",
  "Multi-Branch · two branches",
  "RM259/month or RM2,590/year",
  "Founding rates for eligible clinics",
  "Three branches cost RM428 per month",
  "Each extra branch costs RM129/month or RM1,290/year",
])
  assert.ok(pricing.includes(text), `Missing pricing detail: ${text}`);
for (const path of pairs[3]) {
  const html = pages.get(path);
  for (const price of ["RM1,788", "RM1,490", "RM3,588", "RM2,990"])
    assert.ok(html.includes(price), `${path}: correct first-year arithmetic`);
}
const missingGuide = await fetch(origin + "/guides/not-a-real-guide");
assert.equal(
  missingGuide.status,
  404,
  "Unknown guide slug must not become duplicate content",
);
for (const path of pairs[0]) {
  const html = pages.get(path);
  const scripts = [
    ...html.matchAll(
      /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g,
    ),
  ].map((x) => JSON.parse(x[1]));
  const nodes = scripts.flatMap((x) => x["@graph"] || [x]);
  const faq = nodes.find((x) => x["@type"] === "FAQPage");
  assert.equal(faq.mainEntity.length, 9);
  for (const question of faq.mainEntity) {
    assert.ok(
      html.includes(question.name),
      `${path}: FAQ question is visible HTML`,
    );
    assert.ok(
      html.includes(
        question.acceptedAnswer.text
          .replaceAll("&", "&amp;")
          .replaceAll("'", "&#x27;"),
      ),
      `${path}: FAQ answer matches visible HTML`,
    );
  }
  for (const id of ["product-facts", "product-previews", "buying-checklist"])
    assert.ok(
      html.includes(`id="${id}"`),
      `${path}: useful buying content rendered on server`,
    );
  assert.ok(
    html.includes("RM1,490") && html.includes("RM2,990"),
    `${path}: annual subscriptions without setup fees`,
  );
  assert.ok(html.includes("<table"), `${path}: semantic plan comparison`);
  const software = nodes.find((x) => x["@type"] === "SoftwareApplication");
  assert.equal(software["@id"], `${site}/products/sumero-healthos#software`);
  assert.deepEqual(
    software.offers.map((x) => [x.name, x.price]),
    [
      ["Professional", 149],
      ["Multi-Branch", 299],
    ],
  );
  assert.ok(
    software.offers.every(
      (x) => x.priceSpecification.billingDuration === "P1M",
    ),
  );
  assert.ok(
    html.includes("RM149") && html.includes("RM299"),
    `${path}: public prices`,
  );
  const bot = await fetch(origin + path, {
    headers: { "User-Agent": "OAI-SearchBot" },
  });
  assert.equal(bot.status, 200, `${path}: ChatGPT crawler access`);
}
const sitemap = await (await fetch(origin + "/sitemap.xml")).text();
for (const path of paths)
  assert.ok(
    sitemap.includes(`<loc>${site}${path === "/" ? "" : path}</loc>`),
    `${path}: sitemap entry`,
  );
assert.ok(
  !sitemap.includes("/login"),
  "Do not submit noindex login in sitemap",
);
assert.ok(
  !sitemap.includes("lastmod"),
  "Do not manufacture last-modified dates",
);
assert.equal(
  (sitemap.match(/hreflang="ms-MY"/g) || []).length,
  paths.length,
  "Sitemap includes every language pair",
);
for (const loginPath of ["/login", "/ms/log-masuk"]) {
  assert.ok(!sitemap.includes(loginPath));
  const login = await (
    await fetch(origin + loginPath, { headers: { "User-Agent": "Googlebot" } })
  ).text();
  assert.ok(login.includes("noindex"));
  assert.doesNotMatch(login, /<input[^>]+type="password"/);
  for (const html of [login, pages.get("/pricing"), pages.get("/ms/hubungi")]) {
    assert.ok(html.includes('href="https://app.sumerotech.com/login"'));
  }
  assert.ok(
    login
      .split("<main")[1]
      .includes('href="https://bizos.sumerotech.com/cloud"'),
  );
}
for (const path of [
  "/",
  "/ms",
  "/products",
  "/ms/produk",
  ...companyPairs[2],
]) {
  const html = pages.get(path);
  assert.ok(
    html.includes("data-bizos-trial") &&
      html.includes('href="https://bizos.sumerotech.com/plans#pricing"'),
    path,
  );
  if (path.endsWith("/sumero-bizos")) {
    const questions = [...html.matchAll(/<summary[^>]*>(.*?)<\/summary>/g)].map(
      (m) => m[1],
    );
    assert.equal(questions.length, 5);
    assert.ok(html.includes('"@type":"FAQPage"'));
    for (const q of questions)
      assert.ok(html.includes('"name":' + JSON.stringify(q)), q);
    for (const price of ["RM49", "RM99", "RM199", "RM490", "RM990", "RM1,990"])
      assert.ok(html.includes(price), price);
  }
}
assert.ok(pages.get("/terms").includes('id="billing"'));
assert.ok(pages.get("/pricing").includes('href="/terms#billing"'));
for (const path of ["/", "/products"]) {
  const main = pages.get(path).split("<main")[1].split("</main>")[0];
  for (const product of ["healthos", "bizos"])
    assert.ok(main.includes('href="/products/sumero-' + product + '"'), path);
  assert.ok(pages.get(path).includes("/social/company.png"));
  assert.doesNotMatch(main, /Register Patient|DEMO CLINIC/);
}
for (const action of ["demo", "pricing"])
  assert.ok(pages.get("/").includes(`data-home-action="${action}"`));
const bizos = pages
  .get("/products/sumero-bizos")
  .split("<main")[1]
  .split("</main>")[0];
for (const [name, month, year] of [
  ["Starter", "RM49", "RM490"],
  ["Business", "RM99", "RM990"],
  ["Pro", "RM199", "RM1,990"],
]) {
  const card = bizos
    .split("<article")
    .find((part) => part.includes(`>${name}</h3>`))
    ?.split("</article>")[0];
  assert.ok(
    card?.includes(`>${month}</strong>`) && card.includes(`${year} / year`),
    name,
  );
}
for (const text of [
  "proposed prices",
  "14-day free trial",
  "fictional records only",
  "No card required",
  "No automatic charges",
  'href="https://bizos.sumerotech.com/plans#pricing"',
  'href="/contact?topic=bizos"',
])
  assert.ok(bizos.includes(text), text);

const profiles = [
  "https://www.instagram.com/sumerotech/",
  "https://www.linkedin.com/company/sumero-technologies/",
];
for (const path of ["/", "/ms"]) {
  for (const url of profiles)
    assert.ok(pages.get(path).includes(`href="${url}"`), path);
  assert.ok(
    pages.get(path).includes(`"sameAs":${JSON.stringify(profiles)}`),
    path,
  );
}
const robots = await (await fetch(origin + "/robots.txt")).text();
assert.ok(robots.includes("User-Agent: OAI-SearchBot"));
assert.ok(robots.includes("Disallow: /api/"));
const social = await fetch(origin + "/social/healthos.png");
assert.equal(social.status, 200);
assert.ok(social.headers.get("content-type").includes("image/png"));
const png = Buffer.from(await social.arrayBuffer());
assert.equal(png.readUInt32BE(16), 1200);
assert.equal(png.readUInt32BE(20), 630);
console.log(
  `${paths.length} pages: unique titles, canonical URLs, SSR language, indexability and JSON-LD pass. Language pairs, crawler access, sitemap, noindex login and 1200×630 social image pass.`,
);
