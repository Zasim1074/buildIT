import { expect, test } from "@playwright/test";

const productionOrigin = process.env.NEXT_PUBLIC_SITE_URL || "https://builditstudio.vercel.app";
const publicRouteImages = {
  "/": "/og-card.png",
  "/services": "/og-card.png",
  "/work": "/og-card.png",
  "/contact": "/og-card.png",
  "/work/trackhire": "/projects/trackhire-jobs.webp",
  "/work/llm-reliability-lab": "/projects/llm-lab.webp",
  "/work/hotel-sanwariya": "/projects/hotel-sanwariya.webp",
  "/work/blue-ribbon-bakery": "/projects/blue-ribbon-bakery.webp",
};

type JsonLdNode = Record<string, unknown>;

function schemaNodes(value: unknown): JsonLdNode[] {
  if (Array.isArray(value)) return value.flatMap(schemaNodes);
  if (!value || typeof value !== "object") return [];

  const node = value as JsonLdNode;
  const graph = Array.isArray(node["@graph"]) ? node["@graph"].flatMap(schemaNodes) : [];
  return [node, ...graph];
}

function hasSchemaType(node: JsonLdNode, type: string) {
  const value = node["@type"];
  return value === type || (Array.isArray(value) && value.includes(type));
}

test("home page exposes its primary content and navigation", async ({ page }) => {
  const consoleErrors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push(message.text());
  });
  await page.goto("/");
  await expect(page).toHaveTitle(/Build IT/i);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("You imagine it. We build IT.");
  await expect(page.locator(".hero").getByRole("link", { name: "Discuss your product", exact: true })).toBeVisible();
  await expect(page.locator("main")).toHaveAttribute("id", "main");
  expect(consoleErrors).toEqual([]);
});

test("hero provides a reduced-motion fallback", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".hero-art .abstract-visual .arc")).toHaveCount(3);
  await expect(page.locator(".hero-art .arc-one")).toHaveCSS("animation-name", "none");
  await expect(page.locator("#services .services-intro")).toHaveCSS("opacity", "1");
  await expect(page.locator(".abstract-visual canvas")).toHaveCount(0);
});

test("inner page 3D background respects reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/services");
  const canvas = page.locator(".scroll-scene");
  await expect(canvas).toHaveAttribute("aria-hidden", "true");
  await expect(canvas).toBeHidden();
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("hero retains its original arcs while the navbar globe and progress track scroll", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const arcs = page.locator(".hero-art .hero-magnet-content");
  const artwork = page.locator(".hero-art-travel");
  const globe = page.locator(".site-header .nav-brand-globe");
  const core = globe.locator("span > span");
  const progress = page.locator(".nav-scroll-progress > span");
  await expect(arcs.locator(".arc")).toHaveCount(3);
  await expect(page.locator(".site-atmosphere")).toBeHidden();
  await expect(arcs).toHaveCSS("animation-name", "hero-art-idle-drift");
  await expect(page.locator(".hero-art-stage")).toHaveAttribute("data-travelling", "");
  await expect(artwork).toHaveCSS("opacity", "1");
  await expect(globe.locator("i")).toHaveCount(3);
  await expect(core).toHaveCSS("animation-name", "none");
  await expect(progress).toHaveCSS("transform", "matrix(0, 0, 0, 1, 0, 0)");

  const initialAngle = await core.evaluate(element => getComputedStyle(element).transform);
  await page.evaluate(() => window.scrollTo({ top: 300, behavior: "instant" }));
  await expect(artwork).toHaveCSS("opacity", "0");
  await expect(core).not.toHaveCSS("transform", initialAngle);
  const firstAngle = await core.evaluate(element => getComputedStyle(element).transform);
  await page.evaluate(() => window.scrollTo({ top: 570, behavior: "instant" }));
  await expect(core).not.toHaveCSS("transform", firstAngle);
  const stoppedAngle = await core.evaluate(element => getComputedStyle(element).transform);
  await page.waitForTimeout(250);
  await expect(core).toHaveCSS("transform", stoppedAngle);
  await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }));
  await expect(progress).toHaveCSS("transform", "matrix(1, 0, 0, 1, 0, 0)");
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await expect(artwork).toHaveCSS("opacity", "1");
  await expect(progress).toHaveCSS("transform", "matrix(0, 0, 0, 1, 0, 0)");

  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(arcs).toHaveCSS("animation-name", "none");
  await expect(artwork).toHaveCSS("transform", "none");
  await expect(core).toHaveCSS("transform", "none");
});

test("About reveals existing copy from the requested directions and respects reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const about = page.locator("#about");
  const heading = about.locator("h2");
  const lead = about.locator(".studio-intro-lead");
  const values = about.locator(".studio-values > div");
  const description = about.locator(".studio-intro-copy > p").nth(1);
  await expect(heading).toHaveCSS("animation-name", "about-enter-left");
  await expect(lead).toHaveCSS("animation-name", "about-enter-left");
  await expect(values).toHaveCount(3);
  for (const value of await values.all()) await expect(value).toHaveCSS("animation-name", "about-enter-bottom");
  await expect(description).toHaveCSS("animation-name", "about-enter-bottom");
  await expect.poll(() => about.evaluate(element => getComputedStyle(element, "::before").animationName)).toBe("about-light-up");

  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(heading).toHaveCSS("animation-name", "none");
  await expect(heading).toHaveCSS("opacity", "1");
  await expect(lead).toHaveCSS("animation-name", "none");
  await expect(description).toHaveCSS("animation-name", "none");
});

test("project links stay keyboard accessible in the scrolling showcase", async ({ page }) => {
  await page.goto("/#work");
  const section = page.getByRole("region", { name: "Proof of our work." });
  const cards = section.locator(".gallery-card");
  await expect(cards).toHaveCount(4);
  await section.getByRole("link", { name: "View all work" }).focus();
  for (const card of await cards.all()) {
    await page.keyboard.press("Tab");
    await expect(card.getByRole("link")).toBeFocused();
    await expect(card).toBeInViewport({ ratio: 0.9 });
  }
  const link = cards.last().getByRole("link", { name: /Blue Ribbon Bakery/ });
  await link.press("Enter");
  await expect(page).toHaveURL(/\/work\/blue-ribbon-bakery$/);
});

test("project gallery pins on desktop with no dead scroll and swipes elsewhere", async ({ page }, testInfo) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const gallery = page.locator(".gallery");
  const track = gallery.locator(".gallery-track");
  const cards = gallery.locator(".gallery-card");
  const desktop = testInfo.project.name === "desktop-chromium";
  await expect(gallery).toHaveAttribute("data-pinned", String(desktop));

  if (desktop) {
    const size = await gallery.evaluate((element) => {
      const trackElement = element.querySelector(".gallery-track") as HTMLElement;
      return { scroll: element.clientHeight - window.innerHeight, travel: trackElement.scrollWidth - element.clientWidth };
    });
    expect(Math.abs(size.scroll - size.travel)).toBeLessThanOrEqual(1);

    const margin = await page.locator(".services-section .container").evaluate((element) => {
      const { left, right } = element.getBoundingClientRect();
      return { left, right };
    });
    const scrollToEdge = (edge: "start" | "end") => gallery.evaluate((element, to) => window.scrollTo({
      top: element.getBoundingClientRect().top + window.scrollY + (to === "end" ? element.clientHeight - window.innerHeight : 0),
      behavior: "instant",
    }), edge);
    const edgeOf = (card: typeof cards, side: "left" | "right") =>
      card.evaluate((element, key) => element.getBoundingClientRect()[key], side);

    await scrollToEdge("start");
    await expect.poll(async () => Math.abs(await edgeOf(cards.first(), "left") - margin.left)).toBeLessThanOrEqual(1);
    const gapBelow = await cards.first().evaluate((element) => window.innerHeight - element.getBoundingClientRect().bottom);
    expect(gapBelow).toBeLessThan(90);
    await scrollToEdge("end");
    await expect.poll(async () => Math.abs(await edgeOf(cards.last(), "right") - margin.right)).toBeLessThanOrEqual(1);
  } else {
    await gallery.scrollIntoViewIfNeeded();
    await gallery.locator(".gallery-viewport").evaluate((element) => element.scrollTo({ left: element.scrollWidth, behavior: "instant" }));
    await expect(cards.last()).toBeInViewport({ ratio: 0.5 });
  }
  await expect.poll(() => cards.locator("img").evaluateAll((images) =>
    images.every((image) => (image as HTMLImageElement).complete && (image as HTMLImageElement).naturalWidth > 0),
  )).toBe(true);

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  await expect(gallery).toHaveAttribute("data-pinned", "false");
  await expect(track).toHaveCSS("transform", "none");
});

test("deep links land on their section after the gallery pins", async ({ page }) => {
  await page.goto("/#contact");
  await expect(page.locator("#contact")).toBeInViewport();
});

test("header logo returns to the top of the homepage", async ({ page }) => {
  const logo = page.getByRole("banner").getByRole("link", { name: "Build IT home" });
  await page.goto("/#contact");
  await logo.click();
  await expect(page).toHaveURL("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("You imagine it. We build IT.");
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);

  await page.goto("/#work");
  await expect(page.getByRole("region", { name: "Proof of our work." })).toBeInViewport();
  await page.waitForTimeout(500);
  await logo.click();
  await expect(page).toHaveURL("/");
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});

test("desktop fixed navigation scrolls to homepage sections without changing routes", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-chromium", "Desktop navigation only");
  await page.goto("/");
  const header = page.locator(".site-header");
  await page.getByRole("navigation", { name: "Primary navigation" }).getByRole("link", { name: "Work" }).click();
  await expect(page).toHaveURL(/\/#work$/);
  await expect(page.getByRole("region", { name: "Proof of our work." })).toBeInViewport();
  const headerTop = await header.evaluate((element) => element.getBoundingClientRect().top);
  expect(headerTop).toBe(0);
});

test("primary routes render headings without horizontal overflow", async ({ page }) => {
  for (const route of ["/", "/services", "/work", "/contact"]) {
    await page.goto(route);
    await expect(page.locator("h1, h2").first()).toBeVisible();
    const hasOverflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    expect(hasOverflow, `${route} should not overflow horizontally`).toBe(false);
  }
});

test("compact navigation opens with an opaque panel and scrolls to a section", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === "desktop-chromium", "Compact navigation only");
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation" }).click();
  const navigation = page.getByRole("navigation", { name: "Mobile navigation" });
  await expect(navigation).toBeVisible();
  await expect(navigation).toHaveCSS("background-color", "rgb(8, 9, 13)");
  await navigation.getByRole("link", { name: /Services/ }).click();
  await expect(page).toHaveURL(/\/#services$/);
  await expect(page.locator("#main #services")).toBeInViewport();
  expect(await page.locator(".site-header").evaluate((element) => element.getBoundingClientRect().top)).toBe(0);
});

test("Hotel Sanwariya appears in work and has a case-study route", async ({ page }) => {
  await page.goto("/#work");
  await page.getByRole("link", { name: /Hotel Sanwariya.*Read case study/ }).click();
  await expect(page).toHaveURL(/\/work\/hotel-sanwariya$/);
  await expect(page.getByRole("heading", { level: 1, name: "Hotel Sanwariya" })).toBeVisible();
  await expect(page.getByRole("img", { name: "Hotel Sanwariya website preview" })).toBeVisible();
  await expect(page.getByRole("link", { name: /Visit live website/ })).toHaveAttribute("href", "https://sanwariyahotel.com/");
});

test("bakery concept is clearly labelled and has a case study", async ({ page }) => {
  await page.goto("/work/blue-ribbon-bakery");
  await expect(page.getByRole("heading", { level: 1, name: "Blue Ribbon Bakery" })).toBeVisible();
  await expect(page.getByText("Concept study", { exact: false }).first()).toBeVisible();
  await expect(page.getByRole("img", { name: "Blue Ribbon Bakery storefront concept imagery" })).toBeVisible();
});

test("contact form has accessible labels and validates required input", async ({ page }) => {
  await page.goto("/#contact");
  const contactBlock = page.locator(".contact-block");
  await expect(contactBlock.getByText("Your direct team")).toHaveCount(0);
  await expect(contactBlock.getByText("Jaseem Quraishi")).toHaveCount(0);
  await expect(contactBlock.getByText("Dhruv Moses Vats")).toHaveCount(0);
  await expect(
    contactBlock.locator(
      'a[href^="mailto:"], a[href^="tel:"], a[href^="https://wa.me/"]',
    ),
  ).toHaveCount(0);
  await expect(page.getByLabel("Name", { exact: true })).toHaveAttribute("required", "");
  await expect(page.getByLabel("Mobile number", { exact: true })).toHaveAttribute("required", "");
  await expect(page.getByLabel("Business name", { exact: true })).not.toHaveAttribute("required");
  await expect(page.getByLabel("Email", { exact: true })).toHaveAttribute("type", "email");
  await expect(page.getByLabel("Email", { exact: true })).not.toHaveAttribute("required");
  await expect(page.locator('input[name="services"]')).toHaveCount(6);
  await expect(page.locator('input[name="services"][required]')).toHaveCount(0);
  await expect(page.getByRole("group", { name: "Services" })).toBeVisible();
  await expect(page.locator('textarea[name="description"]')).not.toHaveAttribute("required");
  await expect(page.getByLabel("Estimated budget")).not.toHaveAttribute("required");
  await page.getByRole("button", { name: /Send enquiry/ }).click();
  await expect(page.getByLabel("Name", { exact: true })).toBeFocused();
  await page.getByLabel("Name", { exact: true }).fill("Alex Example");
  await page.getByRole("button", { name: /Send enquiry/ }).click();
  await expect(page.getByLabel("Mobile number", { exact: true })).toBeFocused();
});

test("contact requires a service or a description of at least 30 characters", async ({ page }) => {
  await page.route("**/api/contact", (route) => route.fulfill({ json: {} }));
  await page.goto("/#contact");
  await page.getByLabel("Name", { exact: true }).fill("Alex Example");
  await page.getByLabel("Mobile number", { exact: true }).fill("+91 9876543210");
  const submit = page.getByRole("button", { name: "Send enquiry" });
  const description = page.getByLabel("Product description", { exact: true });
  await submit.click();
  await expect(page.locator("#requirement-error")).toContainText("at least 30 characters");
  await expect(page.locator(".whatsapp-actions a")).toHaveCount(0);
  await description.fill("a".repeat(29));
  await submit.click();
  await expect(page.locator("#requirement-error")).toBeVisible();
  await description.fill("a".repeat(30));
  await submit.click();
  await expect(page.locator(".whatsapp-actions a")).toHaveCount(1);
  await description.fill("");
  const servicePicker = page.getByRole("button", { name: "Select services" });
  if (await servicePicker.isVisible()) await servicePicker.click();
  await page.getByRole("checkbox", { name: "Website Development" }).check();
  await submit.click();
  await expect(page.locator(".whatsapp-actions a")).toHaveCount(1);
});

test("contact form emails the inquiry and prepares WhatsApp for Dhruv", async ({ page }) => {
  let payload: Record<string, unknown> = {};
  await page.route("**/api/contact", async (route) => {
    payload = route.request().postDataJSON();
    await route.fulfill({ status: 200, contentType: "application/json", body: "{}" });
  });
  await page.goto("/#contact");
  await page.getByLabel("Name", { exact: true }).fill("Alex Example");
  await page.getByLabel("Mobile number", { exact: true }).fill("+91 9876543210");
  const servicePicker = page.getByRole("button", { name: "Select services" });
  if (await servicePicker.isVisible()) await servicePicker.click();
  await page.getByRole("checkbox", { name: "Website Development" }).check();
  await page.getByRole("checkbox", { name: "Backend & API Engineering" }).check();
  const selected = page.getByRole("button", { name: "2 selected" });
  if (await selected.isVisible()) {
    await selected.click();
    await expect(selected).toHaveAttribute("aria-expanded", "false");
  }
  await page.getByLabel("Estimated budget").fill("Flexible");
  await page.getByRole("button", { name: "Send enquiry" }).click();
  await expect(page.getByRole("status")).toContainText("contact you as soon as possible");
  const href = await page.getByRole("link", { name: "Continue to WhatsApp" }).getAttribute("href");
  const url = new URL(href ?? "");
  expect(url.pathname).toBe("/919555985754");
  expect(url.searchParams.get("text")).toContain("Name: Alex Example");
  expect(url.searchParams.get("text")).toContain("Estimated budget: Flexible");
  expect(payload).toMatchObject({ name: "Alex Example", budget: "Flexible", services: ["Website Development", "Backend & API Engineering"] });
});

test("footer contact links call both founders at their published numbers", async ({ page }) => {
  await page.goto("/");
  const contacts = page.locator(".footer-contact");
  await expect(
    contacts.getByRole("link", {
      name: "Call Jaseem Quraishi at +91 9555917856",
    }),
  ).toHaveAttribute("href", "tel:+919555917856");
  await expect(
    contacts.getByRole("link", {
      name: "Call Dhruv Moses Vats at +91 9555985754",
    }),
  ).toHaveAttribute("href", "tel:+919555985754");
  await expect(contacts.locator('a[href^="tel:"]')).toHaveCount(2);
});

test("public routes have unique metadata, valid schema, and crawlable links", async ({ page, request }, testInfo) => {
  test.setTimeout(90_000);
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  const internalPaths = new Set<string>();

  for (const [route, imagePath] of Object.entries(publicRouteImages)) {
    await page.goto(route);
    const expectedUrl = route === "/" ? productionOrigin : `${productionOrigin}${route}`;
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", expectedUrl);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", expectedUrl);
    await expect(page.locator('meta[property="og:title"]')).not.toHaveAttribute("content", "");
    await expect(page.locator('meta[name="twitter:title"]')).not.toHaveAttribute("content", "");
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("meta[name='robots']")).not.toHaveAttribute("content", /noindex/);

    const title = await page.title();
    const description = await page.locator('meta[name="description"]').getAttribute("content");
    expect(title.length, `${route} has no title`).toBeGreaterThan(0);
    expect(description?.length, `${route} has no description`).toBeGreaterThan(0);
    await expect(page.locator('meta[property="og:description"]')).toHaveAttribute("content", description ?? "");
    await expect(page.locator('meta[name="twitter:description"]')).toHaveAttribute("content", description ?? "");
    titles.add(title);
    descriptions.add(description ?? "");

    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", `${productionOrigin}${imagePath}`);
    await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute("content", `${productionOrigin}${imagePath}`);

    const missingAlt = await page.locator("img").evaluateAll((images) =>
      images.filter((image) => !image.hasAttribute("alt")),
    );
    expect(missingAlt, `${route} has images without alt attributes`).toHaveLength(0);

    const schemaTexts = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(schemaTexts.length, `${route} has no JSON-LD`).toBeGreaterThan(0);
    const schemas = schemaTexts.map((text) => JSON.parse(text) as unknown);
    const nodes = schemas.flatMap(schemaNodes);
    const schemaOutput = JSON.stringify(schemas);
    const schemaUrls = schemaOutput.match(/https?:\/\/[^"'\\\s]+/g) ?? [];
    expect(schemaUrls.every((url) =>
      url === "https://schema.org" || new URL(url).origin === productionOrigin,
    )).toBe(true);
    expect(schemaOutput).not.toContain("ProfessionalService");
    expect(schemaOutput).not.toContain("Worldwide");
    expect(schemaOutput).not.toContain("jaseem1quraishi@gmail.com");
    expect(schemaOutput).not.toContain("dhruvmoses15@gmail.com");

    const organization = nodes.find((node) => hasSchemaType(node, "Organization"));
    expect(organization?.url).toBe(`${productionOrigin}/`);
    expect(organization).not.toHaveProperty("email");
    expect(organization).not.toHaveProperty("telephone");
    expect(organization).not.toHaveProperty("address");
    const servedRegions = organization?.areaServed;
    expect(servedRegions).toEqual([{ "@type": "Country", name: "India" }]);
    const websiteCount = nodes.filter((node) => hasSchemaType(node, "WebSite")).length;
    expect(websiteCount).toBe(route === "/" ? 1 : 0);

    if (route.startsWith("/work/")) {
      const project = nodes.find((node) => hasSchemaType(node, "CreativeWork"));
      expect(project).toBeDefined();
      expect(project).not.toHaveProperty("sameAs");
      expect(nodes.some((node) => hasSchemaType(node, "BreadcrumbList"))).toBe(true);
    }

    const internalHrefs = await page.locator("a[href]").evaluateAll((anchors) =>
      anchors
        .map((anchor) => anchor.getAttribute("href"))
        .filter((href): href is string => href !== null),
    );
    for (const href of new Set(internalHrefs)) {
      const target = new URL(href, page.url());
      if (target.origin !== new URL(page.url()).origin) continue;
      internalPaths.add(`${target.pathname}${target.search}`);
    }
  }

  if (testInfo.project.name === "desktop-chromium") {
    await Promise.all([...internalPaths].map(async (path) => {
      const response = await request.get(path);
      expect(response.status(), `Broken internal link ${path}`).toBeLessThan(400);
    }));
  }

  expect(titles.size).toBe(Object.keys(publicRouteImages).length);
  expect(descriptions.size).toBe(Object.keys(publicRouteImages).length);

  const sitemapResponse = await request.get("/sitemap.xml");
  expect(sitemapResponse.ok()).toBe(true);
  const sitemap = await sitemapResponse.text();
  const sitemapUrls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
  expect(sitemapUrls.sort()).toEqual(Object.keys(publicRouteImages).map((route) => `${productionOrigin}${route}`).sort());
  expect(sitemap).not.toContain("localhost");

  const robotsResponse = await request.get("/robots.txt");
  expect(robotsResponse.ok()).toBe(true);
  expect(await robotsResponse.text()).toContain(`Sitemap: ${productionOrigin}/sitemap.xml`);
  expect(await robotsResponse.text()).toContain("Disallow: /api/");
  expect((await request.get("/og-card.png")).ok()).toBe(true);
  const missingRoute = await page.goto("/route-that-does-not-exist");
  expect(missingRoute?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("doesn’t exist");
  const missingRouteRobots = await page.locator('meta[name="robots"]').evaluateAll((tags) =>
    tags.map((tag) => tag.getAttribute("content") ?? ""),
  );
  expect(missingRouteRobots.length).toBeGreaterThan(0);
  expect(missingRouteRobots.every((content) => content.includes("noindex"))).toBe(true);
});
