import { expect, test, type Page } from "@playwright/test";

const productionOrigin = process.env.NEXT_PUBLIC_SITE_URL || "https://build-it-ruddy-eight.vercel.app";
const publicRouteImages = {
  "/": "/og-card.png",
  "/services": "/og-card.png",
  "/work": "/og-card.png",
  "/process": "/og-card.png",
  "/about": "/og-card.png",
  "/contact": "/og-card.png",
  "/work/trackhire": "/projects/trackhire-jobs.webp",
  "/work/llm-reliability-lab": "/projects/llm-reliability-lab/page.webp",
  "/work/hotel-sanwariya": "/projects/hotel-sanwariya.webp",
  "/work/blue-ribbon-bakery": "/projects/blue-ribbon-bakery/home.webp",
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
  await expect(page.locator(".hero").getByRole("link", { name: "Discuss your project", exact: true })).toBeVisible();
  await expect(page.locator("main")).toHaveAttribute("id", "main");
  expect(consoleErrors).toEqual([]);
});

const scrollTo = (page: Page, top: number) => page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), top);
/** Scrolls until the element sits in the middle of the screen. */
const centre = (page: Page, selector: string) => page.locator(selector).first().evaluate((element) => {
  const box = element.getBoundingClientRect();
  window.scrollTo({ top: box.top + box.height / 2 + window.scrollY - window.innerHeight / 2, behavior: "instant" });
});

test("the opening screens travel to the work section and back", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const start = page.locator(".hero-work .hero-front");
  const landed = page.locator(".gallery-media").first();
  const flying = page.locator(".flight").filter({ visible: true });
  await expect(page.locator(".hero-screen:visible").first()).toBeVisible();
  await expect(landed).toHaveCSS("opacity", "0");

  for (const direction of ["down", "back up", "down again"]) {
    await scrollTo(page, 160);
    await expect(start, direction).toHaveCSS("opacity", "0");
    await expect(landed, direction).toHaveCSS("opacity", "0");
    // Hotel, TrackHire, bakery and the phone.
    await expect(flying, direction).toHaveCount(4);
    if (direction === "back up") {
      await scrollTo(page, 0);
      await expect(start).toHaveCSS("opacity", "1");
      await expect(flying).toHaveCount(0);
    } else {
      await centre(page, ".gallery-media");
      await expect(landed).toHaveCSS("opacity", "1");
      await expect(start).toHaveCSS("opacity", "0");
      await expect(flying).toHaveCount(0);
    }
  }
});

test("every travelling picture ends in its last section", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await page.locator("html[data-hydrated]").waitFor();
  const shots = page.locator(".ring-tiles [data-fly]");
  await expect(shots).toHaveCount(4);
  await scrollTo(page, 100_000);
  await expect(page.locator(".flight").filter({ visible: true })).toHaveCount(0);
  await expect(page.locator(".ring-tiles [data-away]")).toHaveCount(0);
});

test("every service card opens its own details", async ({ page }) => {
  await page.goto("/");
  const cards = page.locator(".service-tile");
  await expect(cards).toHaveCount(6);
  for (const href of await cards.evaluateAll((links) => links.map((link) => link.getAttribute("href")!))) {
    await page.goto(href);
    await expect(page.locator(new URL(page.url()).hash)).toBeInViewport();
  }
});

test("a service card opens its details, and every card leaves the screen", async ({ page }) => {
  test.skip(page.viewportSize()!.width < 1025, "Small screens show a plain grid.");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await page.locator("html[data-hydrated]").waitFor();
  const ring = await page.locator(".service-ring").evaluate((element) => element.getBoundingClientRect().top + window.scrollY);
  await scrollTo(page, ring + 20);

  const details = page.getByRole("group", { name: "SaaS Product Development" });
  await expect(details).toBeHidden();
  await page.locator(".service-tile h3", { hasText: "SaaS products" }).hover();
  await expect(details).toBeVisible();
  await details.getByRole("link", { name: "TrackHire" }).hover();
  await expect(details).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(details).toBeHidden();

  await scrollTo(page, ring + page.viewportSize()!.height);
  for (const card of await page.locator(".service-tile").all()) await expect(card).not.toBeInViewport();
  await expect(page.locator("#services-heading")).not.toBeInViewport();
  await scrollTo(page, ring + 20);
  for (const card of await page.locator(".service-tile").all()) await expect(card).toBeInViewport();
});

test("contact text and form come in from both sides and go back", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await page.locator("html[data-hydrated]").waitFor();
  const steps = page.locator(".contact-intro li");
  const [first, last, form] = [steps.first(), steps.last(), page.locator(".contact-form")];
  const contact = await page.locator("#contact").evaluate((section) => section.getBoundingClientRect().top + window.scrollY);
  const left = async (part: typeof form) => (await part.boundingBox())!.x;

  await scrollTo(page, contact);
  await expect(last).toHaveCSS("transform", "matrix(1, 0, 0, 1, 0, 0)");
  const [firstAt, lastAt, formAt] = [await left(first), await left(last), await left(form)];
  await scrollTo(page, contact - page.viewportSize()!.height / 2);
  await expect.poll(() => left(form)).toBeGreaterThan(formAt + 50);
  // One after another: the last step still has further to go than the first.
  await expect.poll(() => left(last)).toBeLessThan(lastAt - 50);
  expect(lastAt - await left(last)).toBeGreaterThan(firstAt - await left(first));
});

test("nothing travels under reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.locator("html[data-hydrated]").waitFor();
  await scrollTo(page, 300);
  await expect(page.locator(".hero-screen").first()).toBeVisible();
  await expect(page.locator("[data-away], .flight")).toHaveCount(0);
  await expect(page.locator("canvas")).toHaveCount(0);
});

test("header line tracks reading progress", async ({ page }) => {
  await page.goto("/");
  const progress = page.locator(".nav-scroll-progress > span");
  await expect(progress).toHaveCSS("transform", "matrix(0, 0, 0, 1, 0, 0)");
  await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }));
  await expect(progress).toHaveCSS("transform", "matrix(1, 0, 0, 1, 0, 0)");
});

test("header hides on scroll down and returns on scroll up", async ({ page }) => {
  await page.goto("/");
  await page.locator("html[data-hydrated]").waitFor();
  const top = () => page.locator(".site-header").evaluate((element) => Math.round(element.getBoundingClientRect().bottom));
  await page.mouse.move(200, 400);
  await page.evaluate(() => window.scrollTo({ top: 400, behavior: "instant" }));
  await expect.poll(top).toBe(0);
  // The progress line stays when the header has gone.
  await expect(page.locator(".nav-scroll-progress")).toBeInViewport();
  await page.evaluate(() => window.scrollTo({ top: 300, behavior: "instant" }));
  await expect.poll(top).toBeGreaterThan(60);
});

test("each process picture ends on its own step", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/process");
  const pictures = page.locator(".process-steps .process-picture");
  await expect(pictures).toHaveCount(6);
  for (let step = 0; step < 6; step++) {
    await pictures.nth(step).scrollIntoViewIfNeeded();
    await expect(pictures.nth(step)).toHaveAttribute("data-step", String(step));
  }
});

test("every reveal is readable with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const route of ["/", "/services", "/work", "/process", "/about", "/work/trackhire"]) {
    await page.goto(route);
    const hidden = await page.locator("[data-reveal]").evaluateAll((elements) =>
      elements.filter((element) => getComputedStyle(element).opacity !== "1" || getComputedStyle(element).transform !== "none").length);
    expect(hidden, `${route} hides content`).toBe(0);
  }
});

test("work page groups the projects and keeps each card's two links apart", async ({ page }) => {
  await page.goto("/work");
  const clients = page.getByRole("region", { name: "Client projects" });
  await expect(clients.getByRole("article")).toHaveCount(2);
  await expect(page.getByRole("region", { name: "Independent projects" }).getByRole("article")).toHaveCount(2);
  const hotel = clients.getByRole("article").first();
  await expect(hotel.getByRole("link", { name: /Visit live website/ })).toHaveAttribute("href", "https://sanwariyahotel.com/");
  // On the picture: the name's link covers the whole card.
  await hotel.click({ position: { x: 60, y: 60 } });
  await expect(page).toHaveURL(/\/work\/hotel-sanwariya$/);
});

test("services page opens one service at a time and carries it to the form", async ({ page }) => {
  await page.goto("/services#redesigns");
  const panel = page.getByRole("tabpanel");
  await expect(panel).toHaveCount(1);
  await expect(panel).toHaveAccessibleName(/Redesigns/);
  await expect(panel).toBeInViewport();
  await page.getByRole("tab", { name: /Redesigns/ }).focus();
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("tab", { name: /Custom software/ })).toBeFocused();
  await expect(panel.getByRole("heading", { level: 2 })).toHaveText("Custom Software Development");
  await expect(page).toHaveURL(/#custom-software$/);
  await panel.getByRole("link", { name: "Discuss this service" }).click();
  await expect(page.getByRole("button", { name: /What do you need/ })).toHaveText("Custom Software Development");
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("content stays readable and nothing is pinned", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    for (const block of await page.locator("[data-reveal]").all()) await expect(block).toHaveCSS("opacity", "1");
    await expect(page.locator(".gallery-stage")).toHaveCSS("position", "static");
    await page.goto("/services");
    for (const service of await page.locator(".desk-panel").all()) await expect(service).toBeVisible();
  });
});

test("View all work opens the work page whichever project is showing", async ({ page }) => {
  for (const share of [0, 1 / 3, 2 / 3, 1]) {
    await page.goto("/");
    await page.locator("html[data-hydrated]").waitFor();
    await page.locator(".gallery").evaluate((gallery: HTMLElement, part) => {
      const top = gallery.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top + Math.max(0, gallery.offsetHeight - window.innerHeight) * part, behavior: "instant" });
    }, share);
    await page.locator(".gallery-head").getByRole("link", { name: "View all work" }).click();
    await expect(page).toHaveURL(/\/work$/);
  }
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
  const link = cards.last().getByRole("link", { name: /LLM Reliability Lab/ });
  await link.press("Enter");
  await expect(page).toHaveURL(/\/work\/llm-reliability-lab$/);
});

test("project showcase pins on desktop and swipes elsewhere", async ({ page }, testInfo) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const gallery = page.locator(".gallery");
  const track = gallery.locator(".gallery-track");
  const cards = gallery.locator(".gallery-card");
  const desktop = testInfo.project.name === "desktop-chromium";
  await expect(gallery).toHaveAttribute("data-pinned", String(desktop));

  if (desktop) {
    const gap = await page.locator(".faq-section .container").evaluate((element) => element.getBoundingClientRect().left)
      - await track.evaluate((element) => element.getBoundingClientRect().left);
    expect(Math.abs(gap)).toBeLessThanOrEqual(1);
    for (const index of [0, 1, 2, 3]) {
      await gallery.evaluate((element, at) => window.scrollTo({ top: element.getBoundingClientRect().top + window.scrollY + (element.clientHeight - window.innerHeight) * at / 3, behavior: "instant" }), index);
      const card = cards.nth(index);
      await expect(card).toHaveAttribute("data-active", "true");
      await expect(card.locator(".gallery-copy")).toHaveCSS("opacity", "1");
      await expect(card.locator(".gallery-media")).toHaveCSS("filter", "brightness(1)");
      // Everything has landed: no travelling copy is left over the deck.
      await expect(page.locator(".flight").filter({ visible: true })).toHaveCount(0);
    }
  } else {
    await gallery.scrollIntoViewIfNeeded();
    const next = gallery.getByRole("button", { name: "Next project" });
    const previous = gallery.getByRole("button", { name: "Previous project" });
    await expect(previous).toHaveAttribute("aria-disabled", "true");
    await next.click();
    await expect(cards.nth(1)).toBeInViewport({ ratio: 0.9 });
    await expect(previous).toHaveAttribute("aria-disabled", "false");
    await track.evaluate((element) => element.scrollTo({ left: element.scrollWidth, behavior: "instant" }));
    await expect(cards.last()).toBeInViewport({ ratio: 0.5 });
    await expect(next).toHaveAttribute("aria-disabled", "true");
  }
  await expect.poll(() => cards.locator("img").evaluateAll((images) =>
    images.every((image) => (image as HTMLImageElement).complete && (image as HTMLImageElement).naturalWidth > 0),
  )).toBe(true);

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  await expect(gallery).toHaveAttribute("data-pinned", "false");
  await expect(cards.last().locator(".gallery-media")).toHaveCSS("filter", "none");
});

test("project pictures are shown whole, inside their section", async ({ page }) => {
  await page.goto("/");
  const cropped = await page.locator(".hero-work img, .gallery-picture img, .tile-shot img").evaluateAll(async (images) => {
    const checks = (images as HTMLImageElement[]).map(async (image) => {
      image.loading = "eager";
      await image.decode();
      const { offsetWidth: width, offsetHeight: height, naturalWidth, naturalHeight } = image;
      const sides = 1 - (width / height) / (naturalWidth / naturalHeight);
      return sides > 0.01 ? image.currentSrc : "";
    });
    return (await Promise.all(checks)).filter(Boolean);
  });
  expect(cropped).toEqual([]);
});

test("contact text stays in view while the form scrolls", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-chromium", "The two sit side by side on desktop only");
  await page.goto("/contact");
  const intro = page.locator(".contact-intro");
  const form = page.locator(".contact-form");
  const top = async (part: typeof form) => Math.round((await part.boundingBox())!.y);
  // The form passes under the navbar while the text holds its place.
  await form.evaluate((element) => window.scrollTo({ top: element.getBoundingClientRect().top + window.scrollY - 40, behavior: "instant" }));
  await expect.poll(() => top(form)).toBe(40);
  await expect.poll(() => top(intro)).toBe(104);
  await expect(intro).toBeInViewport({ ratio: 1 });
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
  await page.evaluate(() => window.scrollBy({ top: -100, behavior: "instant" }));
  await logo.click();
  await expect(page).toHaveURL("/");
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});

test("desktop fixed navigation scrolls to homepage sections without changing routes", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-chromium", "Desktop navigation only");
  await page.goto("/");
  await page.getByRole("navigation", { name: "Primary navigation" }).getByRole("link", { name: "Work" }).click();
  await expect(page).toHaveURL(/\/#work$/);
  await expect(page.getByRole("region", { name: "Proof of our work." })).toBeInViewport();
});

test("primary routes render headings without horizontal overflow", async ({ page }) => {
  for (const route of ["/", "/services", "/work", "/process", "/about", "/contact"]) {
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
  await expect(navigation).toHaveCSS("background-color", "rgb(250, 250, 252)");
  await navigation.getByRole("link", { name: /Services/ }).click();
  await expect(page).toHaveURL(/\/#services$/);
  await expect(page.locator("#main #services")).toBeInViewport();
});

test("Hotel Sanwariya appears in work and has a case-study route", async ({ page }) => {
  await page.goto("/#work");
  await page.locator(".gallery-card").getByRole("link", { name: /Hotel Sanwariya/ }).click();
  await expect(page).toHaveURL(/\/work\/hotel-sanwariya$/);
  await expect(page.getByRole("heading", { level: 1, name: "Hotel Sanwariya" })).toBeVisible();
  await expect(page.getByRole("img", { name: "Hotel Sanwariya homepage on a phone" })).toBeVisible();
  await expect(page.getByRole("link", { name: /Visit live website/ })).toHaveAttribute("href", "https://sanwariyahotel.com/");
});

test("case study tour scrolls the real page and rests under reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/work/hotel-sanwariya");
  const screen = page.locator(".tour-phone .tour-page");
  const gap = () => screen.evaluate((element) => Math.round(element.getBoundingClientRect().bottom - element.parentElement!.getBoundingClientRect().bottom));
  await expect.poll(gap).toBeGreaterThan(500);
  await page.locator(".tour").evaluate((element) => window.scrollTo({ top: element.getBoundingClientRect().bottom + window.scrollY - window.innerHeight, behavior: "instant" }));
  await expect.poll(async () => Math.abs(await gap())).toBeLessThanOrEqual(8);

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  await expect(screen).toHaveCSS("transform", "none");
  expect(await page.locator(".tour").evaluate((element) => element.clientHeight / window.innerHeight)).toBeLessThan(1.1);
});

test("project images exist at the size the page reserves", async ({ page }) => {
  for (const slug of ["hotel-sanwariya", "trackhire", "blue-ribbon-bakery", "llm-reliability-lab"]) {
    await page.goto(`/work/${slug}`);
    const wrong = await page.locator(".tour img, .case-picture img").evaluateAll(async (images) => {
      const checks = (images as HTMLImageElement[]).map(async (image) => {
        const file = new Image();
        file.src = decodeURIComponent(new URL(image.currentSrc || image.src).searchParams.get("url") ?? image.src);
        await file.decode();
        return file.naturalWidth === Number(image.getAttribute("width")) && file.naturalHeight === Number(image.getAttribute("height")) ? "" : file.src;
      });
      return (await Promise.all(checks)).filter(Boolean);
    });
    expect(wrong).toEqual([]);
  }
});

test("bakery is labelled as a client project and has a case study", async ({ page }) => {
  await page.goto("/work/blue-ribbon-bakery");
  await expect(page.getByRole("heading", { level: 1, name: "Blue Ribbon Bakery" })).toBeVisible();
  await expect(page.getByText("Client project", { exact: true })).toBeVisible();
  await expect(page.getByRole("img", { name: "Blue Ribbon Bakery homepage on a phone" })).toBeVisible();
  await expect(page.getByText("The customer reviews on the site are sample text.", { exact: false })).toBeVisible();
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
  const name = page.getByLabel("Name", { exact: true });
  const email = page.getByLabel("Email", { exact: true });
  await expect(name).toHaveAttribute("required", "");
  await expect(page.getByRole("group", { name: /at least one/ }).getByRole("textbox")).toHaveCount(2);
  await expect(page.locator("#service-options").getByRole("checkbox")).toHaveCount(0);
  await expect(page.getByLabel("Message", { exact: true })).not.toHaveAttribute("required");
  await expect(page.getByLabel("Business name")).toBeHidden();
  await page.getByText("Add details (optional)").click();
  await expect(page.getByLabel("Business name")).toBeVisible();
  await expect(page.getByLabel("Estimated budget")).not.toHaveAttribute("required");
  await page.getByRole("button", { name: /Send enquiry/ }).click();
  await expect(name).toBeFocused();
  await name.fill("Alex Example");
  await page.getByRole("button", { name: /Send enquiry/ }).click();
  await expect(page.locator("#service-error")).toContainText("at least one");
  const services = page.getByRole("button", { name: /What do you need/ });
  await expect(services).toBeFocused();
  await services.click();
  await expect(page.locator("#service-options").getByRole("checkbox")).toHaveCount(7);
  await page.getByRole("checkbox", { name: "SaaS Product Development" }).check();
  await page.keyboard.press("Escape");
  await expect(services).toBeFocused();
  await expect(services).toHaveAttribute("aria-expanded", "false");
  await page.getByRole("button", { name: /Send enquiry/ }).click();
  await expect(page.locator("#email-error")).toContainText("email or your phone");
  await expect(email).toBeFocused();
});

test("contact form explains a bad contact and an empty brief", async ({ page }) => {
  await page.route("**/api/contact", (route) => route.fulfill({ json: {} }));
  await page.goto("/#contact");
  const email = page.getByLabel("Email", { exact: true });
  const phone = page.getByLabel("Phone", { exact: true });
  const message = page.getByLabel("Message", { exact: true });
  const submit = page.getByRole("button", { name: "Send enquiry" });
  await page.getByLabel("Name", { exact: true }).fill("Alex Example");
  await page.getByRole("button", { name: /What do you need/ }).click();
  await page.getByRole("checkbox", { name: "Not sure yet" }).check();
  await email.fill("alex@");
  await phone.fill("abc");
  await submit.click();
  await expect(page.locator("#email-error")).toBeVisible();
  await expect(email).toBeFocused();
  await email.fill("alex@example.com");
  await submit.click();
  await expect(page.locator("#phone-error")).toBeVisible();
  await expect(phone).toBeFocused();
  await phone.fill("");
  await message.fill("a".repeat(29));
  await submit.click();
  await expect(page.locator("#description-error")).toBeVisible();
  await expect(page.locator(".whatsapp-actions a")).toHaveCount(0);
  await message.fill("a".repeat(30));
  await submit.click();
  await expect(page.locator(".whatsapp-actions a")).toHaveCount(1);
});

for (const [kind, label, value] of [["phone", "Phone", "+91 9876543210"], ["email", "Email", "alex@example.com"]] as const) {
  test(`contact form sends a ${kind}-only enquiry and prepares WhatsApp for Dhruv`, async ({ page }) => {
    let payload: Record<string, unknown> = {};
    await page.route("**/api/contact", async (route) => {
      payload = route.request().postDataJSON();
      await route.fulfill({ status: 200, contentType: "application/json", body: "{}" });
    });
    await page.goto("/#contact");
    await page.getByLabel("Name", { exact: true }).fill("Alex Example");
    await page.getByLabel(label, { exact: true }).fill(value);
    await page.getByRole("button", { name: /What do you need/ }).click();
    await page.getByRole("checkbox", { name: "SaaS Product Development" }).check();
    await page.getByRole("checkbox", { name: "Redesigns & improvements" }).check();
    await page.getByText("Add details (optional)").click();
    await page.getByLabel("Estimated budget").fill("Flexible");
    await page.getByRole("button", { name: "Send enquiry" }).click();
    await expect(page.getByRole("status")).toContainText("contact you as soon as possible");
    const url = new URL(await page.getByRole("link", { name: "Continue to WhatsApp" }).getAttribute("href") ?? "");
    const text = url.searchParams.get("text") ?? "";
    expect(url.pathname).toBe("/919555985754");
    expect(text).toContain(value);
    expect(text).toContain("Estimated budget: Flexible");
    expect(text).not.toContain(kind === "phone" ? "Email:" : "Phone:");
    expect(payload).toMatchObject({ name: "Alex Example", budget: "Flexible", services: ["SaaS Product Development", "Redesigns & improvements"], email: "", phone: "", [kind]: value });
  });
}

test("contact API needs a way to reply", async ({ request }, testInfo) => {
  // The projects share one server, so each needs its own address for the rate limiter.
  const headers = { "x-forwarded-for": `test-${testInfo.project.name}-${testInfo.retry}-${Date.now()}` };
  const data = { name: "Alex Example", services: ["SaaS Product Development"] };
  expect((await request.post("/api/contact", { data, headers })).status()).toBe(400);
  expect((await request.post("/api/contact", { data: { ...data, phone: "abc" }, headers })).status()).toBe(400);
});

test("homepage follows the agreed order", async ({ page }) => {
  await page.goto("/");
  const order = await page.locator("main > section, main > div").evaluateAll((sections) =>
    sections.map((section) => section.className.match(/hero|services|work|process|founders|faq|contact/)?.[0]));
  expect(order).toEqual(["hero", "work", "services", "faq", "contact"]);
  await expect(page.locator(".service-tile h3")).toHaveText(["Business websites", "SaaS products", "Backend systems", "Redesigns", "Custom software", "Mobile apps"]);
});

test("the button in Before you ask opens the process page", async ({ page }) => {
  await page.goto("/");
  await page.locator(".faq-section").getByRole("link", { name: "How we come up with a solution" }).click();
  await expect(page).toHaveURL(/\/process$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("How we come up with a solution.");
  await expect(page.locator(".process-steps li")).toHaveCount(6);
});

test("the menu and footer open the About page, which introduces both founders", async ({ page }) => {
  await page.goto("/");
  const compact = page.getByRole("button", { name: "Open navigation" });
  if (await compact.isVisible()) await compact.click();
  await page.getByRole("banner").getByRole("link", { name: "About", exact: true }).click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Know us before you work with us.");
  await expect(page.locator(".founder-grid").getByRole("heading", { level: 2 })).toHaveText(["Dhruv Moses Vats", "Jaseem Quraishi"]);
  await expect(page.getByRole("contentinfo").getByRole("link", { name: "About", exact: true })).toHaveAttribute("href", "/about");
  // The founders' photos never move.
  await expect(page.locator(".portrait")).toHaveCount(2);
  await expect(page.locator(".portrait[data-fly], [data-reveal] .portrait")).toHaveCount(0);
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
