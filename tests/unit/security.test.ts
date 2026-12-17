import { describe, expect, it } from "vitest";
import { checkRateLimit } from "@/lib/security/rate-limit";
import {
  sanitizePlainText,
  sanitizeRedirectPath,
  sanitizeRichText,
  sanitizeUrl,
} from "@/lib/security/sanitize";

describe("Security sanitizers", () => {
  it("strips dangerous scripts and preserves safe links in rich text", () => {
    const dirty =
      '<p>Clinical <strong onclick="alert(1)">Care</strong></p><script>alert(1)</script><a href="https://mayonaesthetics.com">Site</a><a href="javascript:alert(1)">Bad</a>';
    const clean = sanitizeRichText(dirty);
    expect(clean).not.toContain("<script>");
    expect(clean).not.toContain("onclick");
    expect(clean).not.toContain("javascript:");
    expect(clean).toContain('rel="noopener noreferrer"');
    expect(clean).toContain("<strong>Care</strong>");
  });

  it("validates URLs and rejects unsafe schemes and protocol-relative strings", () => {
    expect(sanitizeUrl("/services#skin")).toBe("/services#skin");
    expect(sanitizeUrl("#booking")).toBe("#booking");
    expect(sanitizeUrl("https://www.mayonaesthetics.com/")).toBe("https://www.mayonaesthetics.com/");
    expect(sanitizeUrl("tel:+917200605707")).toBe("tel:+917200605707");
    expect(sanitizeUrl("//evil.example")).toBe("");
    expect(sanitizeUrl("javascript:alert(1)")).toBe("");
    expect(sanitizeUrl("data:text/html,<script>1</script>")).toBe("");
  });

  it("prevents open redirects", () => {
    expect(sanitizeRedirectPath("/admin/appointments?status=new")).toBe(
      "/admin/appointments?status=new"
    );
    expect(sanitizeRedirectPath("/admin/login")).toBe("/admin");
    expect(sanitizeRedirectPath("/adminlogin")).toBe("/admin");
    expect(sanitizeRedirectPath("https://evil.com")).toBe("/admin");
    expect(sanitizeRedirectPath("//evil.com/phish")).toBe("/admin");
    expect(sanitizeRedirectPath("/\\evil.com")).toBe("/admin");
    expect(sanitizeRedirectPath(undefined)).toBe("/admin");
  });

  it("removes ASCII control characters from plain text", () => {
    expect(sanitizePlainText("  Hello\u0000\u0007 World  ", 20)).toBe("Hello World");
  });
});

describe("Rate limiter", () => {
  it("enforces request limits per key cleanly", () => {
    const key = `test-limit-${Date.now()}-${Math.random()}`;
    expect(checkRateLimit(key, 2, 60_000).allowed).toBe(true);
    expect(checkRateLimit(key, 2, 60_000).allowed).toBe(true);
    const blocked = checkRateLimit(key, 2, 60_000);
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSeconds).toBeGreaterThanOrEqual(1);
    expect(checkRateLimit(`${key}-other`, 2, 60_000).allowed).toBe(true);
  });
});
