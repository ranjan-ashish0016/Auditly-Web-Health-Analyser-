import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { parseHtmlMetrics, AuditMetrics } from "./server/parser";

const USER_AGENT = "SEO-Audit-Bot/1.0 (+https://auditly.app)";
const REQUEST_TIMEOUT_MS = 10000;

export interface ValidationError {
  valid: false;
  status: number;
  error: "MISSING_URL" | "INVALID_URL" | "BLOCKED_URL";
  message: string;
}

export interface ValidationSuccess {
  valid: true;
  url: string;
}

export type ValidationResult = ValidationError | ValidationSuccess;

function normalizeInputUrl(inputUrl: string): string {
  const trimmed = inputUrl.trim();
  if (!trimmed) return trimmed;

  const lower = trimmed.toLowerCase();

  // If already starts with a known protocol, return as is
  if (
    lower.startsWith("http://") ||
    lower.startsWith("https://") ||
    lower.startsWith("file://") ||
    lower.startsWith("ftp://") ||
    lower.startsWith("javascript:") ||
    lower.startsWith("data:")
  ) {
    return trimmed;
  }

  // If it matches any generic URI scheme (e.g. scheme:path), don't prepend https://
  if (/^[a-zA-Z][a-zA-Z0-9+\-.]*:/.test(trimmed)) {
    return trimmed;
  }

  // Otherwise, prepend https://
  return `https://${trimmed}`;
}

function validateAuditUrl(inputUrl: any): ValidationResult {
  if (inputUrl === undefined || inputUrl === null) {
    return {
      valid: false,
      status: 400,
      error: "MISSING_URL",
      message: "URL is required.",
    };
  }

  if (typeof inputUrl !== "string") {
    return {
      valid: false,
      status: 400,
      error: "INVALID_URL",
      message: "Please enter a valid HTTP or HTTPS URL.",
    };
  }

  const trimmed = inputUrl.trim();
  if (!trimmed) {
    return {
      valid: false,
      status: 400,
      error: "MISSING_URL",
      message: "URL is required.",
    };
  }

  const lower = trimmed.toLowerCase();

  // Explicit check for blocked schemes
  if (
    lower.startsWith("file:") ||
    lower.startsWith("ftp:") ||
    lower.startsWith("javascript:") ||
    lower.startsWith("data:")
  ) {
    return {
      valid: false,
      status: 400,
      error: "BLOCKED_URL",
      message: "This URL is not allowed.",
    };
  }

  const normalized = normalizeInputUrl(trimmed);

  let parsed: URL;
  try {
    parsed = new URL(normalized);
  } catch {
    return {
      valid: false,
      status: 400,
      error: "INVALID_URL",
      message: "Please enter a valid HTTP or HTTPS URL.",
    };
  }

  const protocol = parsed.protocol.toLowerCase();
  if (protocol !== "http:" && protocol !== "https:") {
    if (
      protocol === "file:" ||
      protocol === "ftp:" ||
      protocol === "javascript:" ||
      protocol === "data:"
    ) {
      return {
        valid: false,
        status: 400,
        error: "BLOCKED_URL",
        message: "This URL is not allowed.",
      };
    }
    return {
      valid: false,
      status: 400,
      error: "INVALID_URL",
      message: "Please enter a valid HTTP or HTTPS URL.",
    };
  }

  const hostname = parsed.hostname.toLowerCase();
  const cleanedHost = hostname.replace(/^\[|\]$/g, "");

  if (!cleanedHost) {
    return {
      valid: false,
      status: 400,
      error: "INVALID_URL",
      message: "Please enter a valid HTTP or HTTPS URL.",
    };
  }

  // Hostname validation against blocked local/private addresses
  if (
    cleanedHost === "localhost" ||
    cleanedHost.endsWith(".localhost") ||
    cleanedHost.endsWith(".local") ||
    cleanedHost === "127.0.0.1" ||
    cleanedHost.startsWith("127.") ||
    cleanedHost === "0.0.0.0" ||
    cleanedHost.startsWith("10.") ||
    cleanedHost.startsWith("192.168.") ||
    cleanedHost.startsWith("169.254.") ||
    /^172\.(1[6-9]|2[0-9]|3[0-1])\./.test(cleanedHost) ||
    cleanedHost === "::1" ||
    cleanedHost === "::" ||
    cleanedHost.startsWith("fe80:") ||
    cleanedHost.startsWith("fc") ||
    cleanedHost.startsWith("fd")
  ) {
    return {
      valid: false,
      status: 400,
      error: "BLOCKED_URL",
      message: "This URL is not allowed.",
    };
  }

  // Must have a domain extension / dot unless it's a valid public IP
  const isIpAddress = /^(\d{1,3}\.){3}\d{1,3}$/.test(cleanedHost) || cleanedHost.includes(":");
  if (!isIpAddress && !cleanedHost.includes(".")) {
    return {
      valid: false,
      status: 400,
      error: "INVALID_URL",
      message: "Please enter a valid HTTP or HTTPS URL.",
    };
  }

  return { valid: true, url: parsed.toString() };
}

export interface FetchSuccessResult extends AuditMetrics {
  success: true;
  url: string;
  finalUrl: string;
  httpStatus: number;
  responseTime: number;
}

export interface FetchErrorResult {
  success: false;
  status: number;
  error: string;
  message: string;
}

export type FetchResult = FetchSuccessResult | FetchErrorResult;

async function fetchWebpage(targetUrl: string): Promise<FetchResult> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  const startTime = performance.now();

  try {
    const response = await fetch(targetUrl, {
      method: "GET",
      headers: {
        "User-Agent": USER_AGENT,
        Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
      },
      redirect: "follow",
      signal: controller.signal,
    });

    const endTime = performance.now();
    const responseTime = Math.round(endTime - startTime);

    const contentType = response.headers.get("content-type") || "";
    const lowerContentType = contentType.toLowerCase();
    const isHtml =
      lowerContentType.includes("text/html") ||
      lowerContentType.includes("application/xhtml+xml");

    if (!isHtml) {
      return {
        success: false,
        status: 400,
        error: "NON_HTML_RESPONSE",
        message: "The provided URL is not an HTML webpage.",
      };
    }

    const html = await response.text();
    const metrics = parseHtmlMetrics(html);

    return {
      success: true,
      url: targetUrl,
      finalUrl: response.url || targetUrl,
      httpStatus: response.status,
      responseTime,
      title: metrics.title,
      metaDescription: metrics.metaDescription,
      h1Count: metrics.h1Count,
      imagesMissingAlt: metrics.imagesMissingAlt,
      wordCount: metrics.wordCount,
    };
  } catch (err: any) {
    if (err.name === "AbortError" || controller.signal.aborted) {
      return {
        success: false,
        status: 408,
        error: "TIMEOUT",
        message: "The website took too long to respond.",
      };
    }

    const cause = err.cause || {};
    const errorCode = (err.code || cause.code || "").toUpperCase();
    const errorMessage = (err.message || cause.message || "").toLowerCase();

    if (
      errorCode === "ENOTFOUND" ||
      errorCode === "EAI_AGAIN" ||
      errorMessage.includes("getaddrinfo") ||
      errorMessage.includes("dns")
    ) {
      return {
        success: false,
        status: 502,
        error: "DNS_ERROR",
        message: "Unable to resolve the website.",
      };
    }

    if (
      errorCode === "ECONNREFUSED" ||
      errorCode === "ECONNRESET" ||
      errorCode === "EHOSTUNREACH" ||
      errorMessage.includes("connection refused") ||
      errorMessage.includes("failed to fetch")
    ) {
      return {
        success: false,
        status: 503,
        error: "NETWORK_ERROR",
        message: "Unable to connect to the website.",
      };
    }

    if (
      errorCode.includes("CERT") ||
      errorCode.includes("SSL") ||
      errorMessage.includes("ssl") ||
      errorMessage.includes("certificate") ||
      errorMessage.includes("tls")
    ) {
      return {
        success: false,
        status: 400,
        error: "SSL_ERROR",
        message: "Secure connection could not be established.",
      };
    }

    if (
      errorMessage.includes("redirect") ||
      errorMessage.includes("max redirects") ||
      errorCode.includes("REDIRECT")
    ) {
      return {
        success: false,
        status: 400,
        error: "TOO_MANY_REDIRECTS",
        message: "Too many redirects detected.",
      };
    }

    return {
      success: false,
      status: 500,
      error: "NETWORK_ERROR",
      message: "Unable to connect to the website.",
    };
  } finally {
    clearTimeout(timeoutId);
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API endpoint
  app.post("/api/audit", async (req, res) => {
    try {
      const { url } = req.body || {};

      const validation = validateAuditUrl(url);
      if (!validation.valid) {
        return res.status(validation.status).json({
          success: false,
          error: validation.error,
          message: validation.message,
        });
      }

      const result = await fetchWebpage(validation.url);
      if (!result.success) {
        return res.status(result.status).json({
          success: false,
          error: result.error,
          message: result.message,
        });
      }

      return res.json(result);
    } catch (err: any) {
      return res.status(500).json({
        success: false,
        error: "NETWORK_ERROR",
        message: "Unable to connect to the website.",
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*all", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
