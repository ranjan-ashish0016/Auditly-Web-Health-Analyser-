import * as cheerio from "cheerio";

export interface AuditMetrics {
  title: string | null;
  metaDescription: string | null;
  h1Count: number;
  imagesMissingAlt: number;
  wordCount: number;
}

export function parseHtmlMetrics(html: string): AuditMetrics {
  try {
    const $ = cheerio.load(html);

    // 1. Page Title
    let title: string | null = null;
    const rawTitle = $("title").first().text().trim();
    if (rawTitle.length > 0) {
      title = rawTitle;
    }

    // 2. Meta Description
    let metaDescription: string | null = null;
    const metaTag = $('meta[name="description" i]').first();
    const rawMeta = metaTag.attr("content");
    if (rawMeta && rawMeta.trim().length > 0) {
      metaDescription = rawMeta.trim();
    }

    // 3. H1 Count
    const h1Count = $("h1").length;

    // 4. Images Missing ALT
    let imagesMissingAlt = 0;
    $("img").each((_, img) => {
      const alt = $(img).attr("alt");
      if (alt === undefined || alt === null || alt.trim() === "") {
        imagesMissingAlt++;
      }
    });

    // 5. Approximate Word Count
    // Remove non-content elements
    $("script, style, noscript, template, iframe, svg").remove();

    // Extract text from body or root
    const container = $("body").length ? $("body") : $.root();
    const rawText = container.text();

    // Normalize whitespace
    const cleanText = rawText.replace(/\s+/g, " ").trim();
    const wordCount = cleanText.length > 0 ? cleanText.split(" ").filter(Boolean).length : 0;

    return {
      title,
      metaDescription,
      h1Count,
      imagesMissingAlt,
      wordCount,
    };
  } catch (err) {
    console.error("HTML parsing error:", err);
    return {
      title: null,
      metaDescription: null,
      h1Count: 0,
      imagesMissingAlt: 0,
      wordCount: 0,
    };
  }
}
