import sanitizeHtml from "sanitize-html";

const ALLOWED_SAFE_PROTOCOLS = new Set(["http:", "https:", "mailto:", "tel:"]);

/**
 * Strips disallowed HTML/scripts from rich-text editor output while preserving clean prose markup.
 */
export function sanitizeRichText(dirtyHtml: string): string {
  return sanitizeHtml(dirtyHtml ?? "", {
    allowedTags: [
      "p",
      "br",
      "strong",
      "b",
      "em",
      "i",
      "u",
      "h2",
      "h3",
      "h4",
      "ul",
      "ol",
      "li",
      "blockquote",
      "a",
    ],
    allowedAttributes: {
      a: ["href", "target", "rel"],
    },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    transformTags: {
      a: (tagName, attribs) => {
        const safeHref = sanitizeUrl(attribs.href ?? "") || "#";
        const isExternal = safeHref.startsWith("http://") || safeHref.startsWith("https://");
        return {
          tagName,
          attribs: {
            href: safeHref,
            ...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {}),
          },
        };
      },
    },
  });
}

/**
 * Validates URLs for links, images, and embeds. Rejects javascript:, data:, vbscript:, etc.
 */
export function sanitizeUrl(raw: string): string {
  const value = (raw ?? "").trim();
  if (!value) return "";

  if (value.startsWith("/") && !value.startsWith("//")) {
    return value;
  }
  if (value.startsWith("#") && value.length > 1) {
    return value;
  }

  try {
    const parsed = new URL(value);
    if (!ALLOWED_SAFE_PROTOCOLS.has(parsed.protocol)) {
      return "";
    }
    return parsed.toString();
  } catch {
    return "";
  }
}

/**
 * Validates internal relative redirect paths to prevent open-redirect vulnerabilities.
 */
export function sanitizeRedirectPath(raw: string | null | undefined, fallback = "/admin"): string {
  const value = (raw ?? "").trim();
  if (!value) return fallback;
  if (!value.startsWith("/") || value.startsWith("//") || value.startsWith("/\\")) {
    return fallback;
  }
  if (value.includes("://") || value.toLowerCase().includes("javascript:")) {
    return fallback;
  }
  const barePath = (value.split(/[?#]/)[0] ?? "").replace(/\/+$/, "") || "/";
  if (barePath === "/admin/login" || barePath === "/adminlogin" || barePath === "/admin/dashboard") {
    return fallback;
  }
  return value;
}

/**
 * Strips control characters from user text before building WhatsApp messages or DB storage.
 */
export function sanitizePlainText(raw: string, maxLength = 500): string {
  return (raw ?? "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLength);
}

/**
 * Produces a safe, non-PII diagnostic representation for logs.
 */
export function maskPhoneForLog(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 4) return "***";
  return `***${digits.slice(-4)}`;
}
