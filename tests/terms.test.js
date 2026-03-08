const fs = require("fs");
const path = require("path");

const html = fs.readFileSync(
  path.resolve(__dirname, "../terms.html"),
  "utf8"
);

beforeEach(() => {
  document.documentElement.innerHTML = html;
});

// ---------------------------------------------------------------------------
// 1. HTML Structure
// ---------------------------------------------------------------------------
describe("HTML structure", () => {
  test("has a <title> element", () => {
    expect(document.querySelector("title")).not.toBeNull();
  });

  test("has charset meta tag", () => {
    const charset = document.querySelector('meta[charset]');
    expect(charset).not.toBeNull();
    expect(charset.getAttribute("charset").toLowerCase()).toBe("utf-8");
  });

  test("has viewport meta tag", () => {
    expect(document.querySelector('meta[name="viewport"]')).not.toBeNull();
  });

  test("has exactly one <h1>", () => {
    expect(document.querySelectorAll("h1")).toHaveLength(1);
  });

  test("has multiple <h2> sections", () => {
    expect(document.querySelectorAll("h2").length).toBeGreaterThanOrEqual(5);
  });
});

// ---------------------------------------------------------------------------
// 2. Required Legal Content
// ---------------------------------------------------------------------------
describe("required legal sections", () => {
  const bodyText = () => document.body.textContent;

  test("contains a 'Last updated' date", () => {
    expect(bodyText()).toMatch(/last updated/i);
  });

  test("describes the app's purpose", () => {
    expect(bodyText()).toMatch(/use of the application|tracking.*goalie|lacrosse/i);
  });

  test("covers user accounts and credentials", () => {
    expect(bodyText()).toMatch(/account|credentials/i);
  });

  test("covers subscriptions / paid features", () => {
    expect(bodyText()).toMatch(/subscription/i);
  });

  test("covers refund policy", () => {
    expect(bodyText()).toMatch(/refund/i);
  });

  test("covers user data ownership", () => {
    expect(bodyText()).toMatch(/user.*data|data.*user|retain ownership|ownership/i);
  });

  test("covers acceptable use policy", () => {
    expect(bodyText()).toMatch(/acceptable use|agree not to/i);
  });

  test("covers service availability / no uptime guarantee", () => {
    expect(bodyText()).toMatch(/service availability|uninterrupted|cannot guarantee/i);
  });

  test("covers limitation of liability", () => {
    expect(bodyText()).toMatch(/limitation of liability|not.*liable|as is/i);
  });

  test("mentions changes to the terms", () => {
    expect(bodyText()).toMatch(/changes to these terms|terms.*updated|updated periodically/i);
  });
});

// ---------------------------------------------------------------------------
// 3. Apple In-App Purchase Mandatory Disclosures
// Apple requires apps with IAP to disclose auto-renewal and cancellation rules.
// ---------------------------------------------------------------------------
describe("Apple IAP mandatory disclosures", () => {
  const bodyText = () => document.body.textContent;

  test("references Apple App Store / In-App Purchase for payment", () => {
    expect(bodyText()).toMatch(/apple('s)? app store|in-app purchase/i);
  });

  test("discloses that subscriptions auto-renew", () => {
    expect(bodyText()).toMatch(/automatically renew|auto.?renew/i);
  });

  test("discloses the 24-hour cancellation window before renewal", () => {
    expect(bodyText()).toMatch(/24.hour/i);
  });

  test("directs users to Apple for managing / cancelling subscriptions", () => {
    expect(bodyText()).toMatch(/apple.*account|app store.*account|manage.*cancel/i);
  });

  test("states refunds are handled by Apple, not by the company", () => {
    expect(bodyText()).toMatch(/refund.*apple|apple.*refund|does not process refunds/i);
  });
});

// ---------------------------------------------------------------------------
// 4. Acceptable Use — Specific Prohibitions
// ---------------------------------------------------------------------------
describe("acceptable use prohibitions", () => {
  test("prohibits disrupting or interfering with services", () => {
    expect(document.body.textContent).toMatch(/disrupt|interfere/i);
  });

  test("prohibits accessing other users' data", () => {
    expect(document.body.textContent).toMatch(/data belonging to other users|access.*other user/i);
  });

  test("prohibits unlawful use", () => {
    expect(document.body.textContent).toMatch(/unlawful/i);
  });
});

// ---------------------------------------------------------------------------
// 5. Contact Information
// ---------------------------------------------------------------------------
describe("contact information", () => {
  test("includes company name 'Precision Sports Technologies LLC'", () => {
    expect(document.body.textContent).toMatch(/Precision Sports Technologies LLC/);
  });

  test("includes support email address", () => {
    expect(document.body.textContent).toMatch(/support@goalieiq\.app/);
  });
});
