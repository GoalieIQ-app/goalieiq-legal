/**
 * Cross-document consistency tests.
 *
 * Facts that appear in both privacy.html and terms.html must stay in sync.
 * These tests catch drift between the two documents (e.g. one is updated
 * with a new company name or email while the other is not).
 */

const fs = require("fs");
const path = require("path");

const privacyHtml = fs.readFileSync(
  path.resolve(__dirname, "../privacy.html"),
  "utf8"
);
const termsHtml = fs.readFileSync(
  path.resolve(__dirname, "../terms.html"),
  "utf8"
);

// Helper: extract all occurrences of a regex from a string
function findAll(str, regex) {
  return [...str.matchAll(new RegExp(regex, "gi"))].map((m) => m[0]);
}

// ---------------------------------------------------------------------------
// Company Name
// ---------------------------------------------------------------------------
describe("company name consistency", () => {
  const COMPANY = "Precision Sports Technologies LLC";

  test("privacy.html contains the company name", () => {
    expect(privacyHtml).toContain(COMPANY);
  });

  test("terms.html contains the company name", () => {
    expect(termsHtml).toContain(COMPANY);
  });
});

// ---------------------------------------------------------------------------
// Contact Email
// ---------------------------------------------------------------------------
describe("contact email consistency", () => {
  const EMAIL = "support@goalieiq.app";

  test("privacy.html contains the support email", () => {
    expect(privacyHtml).toContain(EMAIL);
  });

  test("terms.html contains the support email", () => {
    expect(termsHtml).toContain(EMAIL);
  });

  test("both documents reference the same email address", () => {
    const privacyEmails = findAll(privacyHtml, "[a-z0-9._%+\\-]+@[a-z0-9.\\-]+\\.[a-z]{2,}");
    const termsEmails   = findAll(termsHtml,   "[a-z0-9._%+\\-]+@[a-z0-9.\\-]+\\.[a-z]{2,}");

    const uniquePrivacy = [...new Set(privacyEmails.map((e) => e.toLowerCase()))];
    const uniqueTerms   = [...new Set(termsEmails.map((e) => e.toLowerCase()))];

    expect(uniquePrivacy).toEqual(expect.arrayContaining(uniqueTerms));
    expect(uniqueTerms).toEqual(expect.arrayContaining(uniquePrivacy));
  });
});

// ---------------------------------------------------------------------------
// Payment Processor
// ---------------------------------------------------------------------------
describe("payment processor consistency", () => {
  test("privacy.html references Apple for payment processing", () => {
    expect(privacyHtml).toMatch(/apple('s)? app store|in-app purchase/i);
  });

  test("terms.html references Apple for payment processing", () => {
    expect(termsHtml).toMatch(/apple('s)? app store|in-app purchase/i);
  });
});

// ---------------------------------------------------------------------------
// 'Last updated' dates
// ---------------------------------------------------------------------------
describe("'Last updated' date consistency", () => {
  // Strip HTML tags so we can match text that spans across tag boundaries,
  // e.g. <p><strong>Last updated:</strong> March 2026</p>
  function stripTags(html) {
    return html.replace(/<[^>]+>/g, " ");
  }

  const DATE_RE = /last updated[^(A-Za-z)]*([A-Za-z]+ \d{4})/i;

  test("privacy.html has a 'Last updated' date", () => {
    expect(stripTags(privacyHtml)).toMatch(DATE_RE);
  });

  test("terms.html has a 'Last updated' date", () => {
    expect(stripTags(termsHtml)).toMatch(DATE_RE);
  });

  test("both documents share the same 'Last updated' date", () => {
    const privacyDate = stripTags(privacyHtml).match(DATE_RE)?.[1];
    const termsDate   = stripTags(termsHtml).match(DATE_RE)?.[1];

    // If either date is missing the earlier tests will already have failed.
    if (privacyDate && termsDate) {
      expect(privacyDate.toLowerCase()).toBe(termsDate.toLowerCase());
    }
  });
});

// ---------------------------------------------------------------------------
// Data storage provider
// ---------------------------------------------------------------------------
describe("data storage provider consistency", () => {
  test("privacy.html names Supabase as the storage provider", () => {
    expect(privacyHtml).toMatch(/supabase/i);
  });

  // terms.html is not required to mention Supabase (it's a technical detail
  // of implementation, not a legal term), but it must not contradict the
  // privacy policy by naming a *different* storage provider.
  test("terms.html does not reference a conflicting storage provider", () => {
    const conflictingProviders = ["firebase", "aws", "azure", "mongodb"];
    for (const provider of conflictingProviders) {
      expect(termsHtml).not.toMatch(new RegExp(provider, "i"));
    }
  });
});
