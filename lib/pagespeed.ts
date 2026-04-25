import type { LighthouseSnapshot } from "@/lib/types";

interface AuditValue {
  numericValue?: number;
}

interface CategoryValue {
  score?: number;
}

interface PageSpeedResponse {
  lighthouseResult?: {
    categories?: Record<string, CategoryValue>;
    audits?: Record<string, AuditValue>;
  };
}

const CATEGORIES = [
  "performance",
  "seo",
  "accessibility",
  "best-practices",
] as const;

export async function fetchPageSpeedAudit(input: {
  apiKey: string;
  strategy: "desktop" | "mobile";
  storeUrl: string;
}): Promise<LighthouseSnapshot> {
  const endpoint = new URL("https://www.googleapis.com/pagespeedonline/v5/runPagespeed");
  endpoint.searchParams.set("url", input.storeUrl);
  endpoint.searchParams.set("strategy", input.strategy);
  endpoint.searchParams.set("key", input.apiKey);

  for (const category of CATEGORIES) {
    endpoint.searchParams.append("category", category);
  }

  const response = await fetch(endpoint.toString(), {
    headers: {
      Accept: "application/json",
    },
    next: { revalidate: 0 },
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error(`PageSpeed API Error (${response.status}):`, errorText);
    throw new Error(getPageSpeedErrorMessage(response.status, errorText));
  }

  const payload = (await response.json()) as PageSpeedResponse;
  return mapPageSpeedResponse(payload);
}

function getPageSpeedErrorMessage(status: number, responseText: string): string {
  const normalized = responseText.toLowerCase();

  if (status === 429) {
    return "PageSpeed quota was hit. Try again shortly or contact Unbound for a manual audit.";
  }

  if (status === 408 || normalized.includes("timeout")) {
    return "Scan took too long. Try again or contact Unbound for a free manual audit.";
  }

  if (normalized.includes("captcha") || normalized.includes("password")) {
    return "This store may be protected from automated scans. Contact Unbound for a manual audit.";
  }

  return "Audit scan failed for this store. Try again or contact Unbound for a manual audit.";
}

export function mapPageSpeedResponse(payload: PageSpeedResponse): LighthouseSnapshot {
  const categories = payload.lighthouseResult?.categories ?? {};
  const audits = payload.lighthouseResult?.audits ?? {};

  return {
    performanceScore: normalizeScore(categories.performance?.score),
    seoScore: normalizeScore(categories.seo?.score),
    accessibilityScore: normalizeScore(categories.accessibility?.score),
    bestPracticesScore: normalizeScore(categories["best-practices"]?.score),
    lcpSeconds: normalizeMilliseconds(audits["largest-contentful-paint"]?.numericValue),
    lcpSecondsExact: normalizeExactMilliseconds(
      audits["largest-contentful-paint"]?.numericValue,
    ),
    tbtMilliseconds: Math.round(audits["total-blocking-time"]?.numericValue ?? 0),
    cls: roundDecimal(audits["cumulative-layout-shift"]?.numericValue ?? 0),
    fcpSeconds: normalizeMilliseconds(audits["first-contentful-paint"]?.numericValue),
  };
}

function normalizeScore(value?: number): number {
  return Math.round((value ?? 0) * 100);
}

function normalizeMilliseconds(value?: number): number {
  return roundDecimal((value ?? 0) / 1000);
}

function normalizeExactMilliseconds(value?: number): number {
  return (value ?? 0) / 1000;
}

function roundDecimal(value: number): number {
  return Math.round(value * 10) / 10;
}
