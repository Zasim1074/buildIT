import { expect, test } from "@playwright/test";

const productionOrigin = "https://calyster.vercel.app";
const publicRoutes = [
  "/",
  "/services",
  "/work",
  "/about",
  "/contact",
  "/services/website-development",
  "/services/custom-software",
  "/services/web-applications",
  "/services/mobile-applications",
  "/services/api-backend-development",
  "/services/maintenance-deployment",
  "/work/hotel-sanwariya",
  "/work/blue-ribbon-bakery",
];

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

test("background arcs move with scrolling and stop when scrolling stops", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const arc = page.locator(".site-atmosphere .arc-one");
  await page.waitForLoadState("networkidle");
  const translate = () => arc.evaluate((element) => getComputedStyle(element).translate);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForTimeout(300);
  const before = await translate();
  await page.evaluate(() => window.scrollTo({ top: 1500, behavior: "instant" }));
  await expect.poll(translate).not.toBe(before);
  await page.waitForTimeout(500);
  const stopped = await translate();
  await page.waitForTimeout(300);
  expect(await translate()).toBe(stopped);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(arc).toHaveCSS("animation-name", "none");
});

test("project visuals respond to scrolling and respect reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const visual = page.locator(".project-motion-inner").first();
  await expect.poll(() => visual.evaluate((element) => getComputedStyle(element).transform)).not.toBe("none");
  await page.waitForTimeout(1000);
  await visual.evaluate((element) => window.scrollTo({ top: element.getBoundingClientRect().top + window.scrollY - window.innerHeight + 100, behavior: "instant" }));
  await expect(visual).toBeVisible();
  await page.waitForTimeout(500);
  const before = await visual.evaluate((element) => getComputedStyle(element).transform);
  await page.evaluate(() => window.scrollBy({ top: 400, behavior: "instant" }));
  await expect.poll(() => visual.evaluate((element) => getComputedStyle(element).transform)).not.toBe(before);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(visual).toHaveCSS("transform", "none");
});

test("paired project content moves from opposite sides when scrolling", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const project = page.locator(".home-projects .project-feature").first();
  const visual = project.locator(".project-motion");
  const copy = project.locator(".project-copy");
  await project.evaluate((element) => window.scrollTo(0, element.getBoundingClientRect().top + window.scrollY - window.innerHeight + 20));
  await expect.poll(() => visual.evaluate((element) => parseFloat(getComputedStyle(element).translate))).toBeLessThan(0);
  await expect.poll(() => copy.evaluate((element) => parseFloat(getComputedStyle(element).translate))).toBeGreaterThan(0);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(visual).toHaveCSS("translate", "none");
  await expect(copy).toHaveCSS("translate", "none");
});

test("vertical card motion follows scroll in both directions", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const card = page.locator(".home-services article").first();
  const scrollToEdge = async (edge: "entry" | "exit") => card.evaluate((element, position) => {
    const rect = element.getBoundingClientRect();
    const top = rect.top + window.scrollY;
    window.scrollTo({ top: position === "entry" ? top - window.innerHeight + 10 : top + rect.height - 10, behavior: "instant" });
  }, edge);
  const y = () => card.evaluate((element) => parseFloat(getComputedStyle(element).translate.split(" ")[1]));
  await scrollToEdge("entry");
  await expect.poll(y).toBeGreaterThan(0);
  await scrollToEdge("exit");
  await expect.poll(y).toBeLessThan(0);
  await scrollToEdge("entry");
  await expect.poll(y).toBeGreaterThan(0);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(card).toHaveCSS("translate", "none");
});

test("work story anchors its heading and supports reduced motion", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-chromium", "Desktop story layout only");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const heading = page.locator("#work .section-heading");
  await page.locator(".home-projects .project-feature").last().scrollIntoViewIfNeeded();
  await expect(heading).toHaveCSS("position", "sticky");
  const top = await heading.evaluate((element) => element.getBoundingClientRect().top);
  expect(top).toBeGreaterThanOrEqual(100);
  expect(top).toBeLessThan(170);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(heading).toHaveCSS("position", "static");
  await expect(page.locator(".home-projects .project-screenshot").first()).toHaveCSS("animation-name", "none");
});

test("header logo returns to the top of the homepage", async ({ page }) => {
  const logo = page.getByRole("banner").getByRole("link", { name: "Build IT home" });
  await page.goto("/contact");
  await logo.click();
  await expect(page).toHaveURL("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("You imagine it. We build IT.");
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);

  await page.goto("/#work");
  await expect(page.locator("#work")).toBeInViewport();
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
  await expect(page.locator("#work")).toBeInViewport();
  const headerTop = await header.evaluate((element) => element.getBoundingClientRect().top);
  expect(headerTop).toBe(0);
});

test("primary routes render headings without horizontal overflow", async ({ page }) => {
  for (const route of ["/", "/services", "/work", "/about", "/contact"]) {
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
  await expect(page.getByRole("heading", { name: "Hotel Sanwariya" })).toBeVisible();
  await page.getByRole("article").filter({ has: page.getByRole("heading", { name: "Hotel Sanwariya" }) }).getByRole("link", { name: "Read the case study" }).click();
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

test("founder profiles show portraits and contact links", async ({ page }) => {
  await page.goto("/about");
  const portraits = page.locator(".founder-grid-large .portrait img");
  await expect(portraits).toHaveCount(2);
  await expect(portraits.nth(0)).toHaveAttribute("alt", "Jaseem Quraishi");
  await expect(portraits.nth(1)).toHaveAttribute("alt", "Dhruv Moses Vats");
  await expect(page.getByText("Jaseem Quraishi", { exact: true })).toBeVisible();
  await expect(page.getByText("Dhruv Moses Vats", { exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "Email Jaseem Quraishi" })).toHaveAttribute(
    "href",
    "mailto:jaseem1quraishi@gmail.com",
  );
  await expect(page.getByRole("link", { name: "Email Dhruv Moses Vats" })).toHaveAttribute(
    "href",
    "mailto:dhruvmoses15@gmail.com",
  );
  const jaseemLinkedIn = page.getByRole("link", {
    name: "LinkedIn profile for Jaseem Quraishi",
  });
  await expect(jaseemLinkedIn).toHaveAttribute(
    "href",
    "https://www.linkedin.com/in/jaseem-quraishi/",
  );
  await expect(jaseemLinkedIn).toHaveAttribute("target", "_blank");
  await expect(jaseemLinkedIn).toHaveAttribute("rel", "noopener noreferrer");
  await expect(page.getByRole("link", { name: "LinkedIn profile for Dhruv Moses Vats" })).toHaveAttribute(
    "href",
    "https://www.linkedin.com/in/dhruvmoses/",
  );
  await expect(
    page.getByText(/Jaseem leads technical direction from early architecture through production/),
  ).toBeVisible();
  await expect(
    page.getByText(/Dhruv leads business development and client discovery/),
  ).toBeVisible();
});

test("contact form has accessible labels and validates required input", async ({ page }) => {
  await page.goto("/contact");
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
  await page.goto("/contact");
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
  await page.goto("/contact");
  await page.getByLabel("Name", { exact: true }).fill("Alex Example");
  await page.getByLabel("Mobile number", { exact: true }).fill("+91 9876543210");
  await page.getByRole("checkbox", { name: "Website Development" }).check();
  await page.getByLabel("Estimated budget").fill("Flexible");
  await page.getByRole("button", { name: "Send enquiry" }).click();
  await expect(page.getByRole("status")).toContainText("contact you as soon as possible");
  const href = await page.getByRole("link", { name: "Continue to WhatsApp" }).getAttribute("href");
  const url = new URL(href ?? "");
  expect(url.pathname).toBe("/919555985754");
  expect(url.searchParams.get("text")).toContain("Name: Alex Example");
  expect(url.searchParams.get("text")).toContain("Estimated budget: Flexible");
  expect(payload).toMatchObject({ name: "Alex Example", budget: "Flexible", services: ["Website Development"] });
});

test("footer contact links call both founders at their published numbers", async ({ page }) => {
  await page.goto("/about");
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

  for (const route of publicRoutes) {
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

    const imagePath = route === "/work/hotel-sanwariya"
      ? "/projects/hotel-sanwariya.png"
      : route === "/work/blue-ribbon-bakery" ? "/projects/blue-ribbon-bakery.webp" : "/og-card.png";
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

    if (route.startsWith("/services/")) {
      const service = nodes.find((node) => hasSchemaType(node, "Service"));
      expect(service).toBeDefined();
      expect(service?.serviceOutput).toMatchObject({ "@type": "Thing" });
      expect(service?.provider).toMatchObject({ "@id": `${productionOrigin}/#organization` });
      expect(nodes.some((node) => hasSchemaType(node, "BreadcrumbList"))).toBe(true);
    }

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

  expect(titles.size).toBe(publicRoutes.length);
  expect(descriptions.size).toBe(publicRoutes.length);

  const sitemapResponse = await request.get("/sitemap.xml");
  expect(sitemapResponse.ok()).toBe(true);
  const sitemap = await sitemapResponse.text();
  const sitemapUrls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
  expect(sitemapUrls.sort()).toEqual(publicRoutes.map((route) => `${productionOrigin}${route}`).sort());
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
