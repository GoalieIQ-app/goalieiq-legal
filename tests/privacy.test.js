const fs = require("fs");
const path = require("path");

const html = fs.readFileSync(
  path.resolve(__dirname, "../privacy.html"),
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
// 2. Required Legal Content (Apple App Store & general compliance)
// ---------------------------------------------------------------------------
describe("required legal sections", () => {
  const bodyText = () => document.body.textContent;

  test("contains a 'Last updated' date", () => {
    expect(bodyText()).toMatch(/last updated/i);
  });

  test("mentions data collection", () => {
    expect(bodyText()).toMatch(/information we collect|data we collect|collect/i);
  });

  test("mentions how data is used", () => {
    expect(bodyText()).toMatch(/how we use|use.*information|use.*data/i);
  });

  test("mentions data storage / security", () => {
    expect(bodyText()).toMatch(/data storage|data security|security/i);
  });

  test("mentions data sharing with third parties", () => {
    expect(bodyText()).toMatch(/data sharing|third part|share.*information/i);
  });

  test("states data is NOT sold to third parties", () => {
    expect(bodyText()).toMatch(/does not sell|not sell.*personal|not.*rent.*trade/i);
  });

  test("includes children's privacy section (COPPA)", () => {
    expect(bodyText()).toMatch(/children('s)? privacy|under.*13|coppa/i);
  });

  test("describes user rights (access/delete)", () => {
    expect(bodyText()).toMatch(/user rights|delete.*account|request.*removal|remove.*data/i);
  });

  test("mentions changes to the policy", () => {
    expect(bodyText()).toMatch(/changes to this policy|policy.*updated|update.*periodically/i);
  });
});

// ---------------------------------------------------------------------------
// 3. Third-Party Services Disclosure
// ---------------------------------------------------------------------------
describe("third-party service disclosures", () => {
  test("discloses Supabase as the data storage provider", () => {
    expect(document.body.textContent).toMatch(/supabase/i);
  });

  test("discloses Apple In-App Purchase for payments", () => {
    expect(document.body.textContent).toMatch(/apple('s)? app store|in-app purchase|apple.*payment/i);
  });

  test("states payment information is NOT collected by GoalieIQ", () => {
    expect(document.body.textContent).toMatch(/does not collect.*payment|payment.*handled.*apple/i);
  });
});

// ---------------------------------------------------------------------------
// 4. Contact Information
// ---------------------------------------------------------------------------
describe("contact information", () => {
  test("includes company name 'Precision Sports Technologies LLC'", () => {
    expect(document.body.textContent).toMatch(/Precision Sports Technologies LLC/);
  });

  test("includes support email address", () => {
    expect(document.body.textContent).toMatch(/support@goalieiq\.app/);
  });
});
