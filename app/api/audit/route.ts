import { NextResponse } from "next/server";

import { fetchPageSpeedAudit } from "@/lib/pagespeed";
import { calculateRevenueSnapshot } from "@/lib/revenueCalc";
import { calculateHealthScore, getScoreVerdict } from "@/lib/scoreCalc";
import type { AuditFormValues, AuditResult } from "@/lib/types";
import { isPasswordProtectedShopifyUrl, sanitizeStoreUrl } from "@/lib/utils";

const RESULT_CACHE_TTL_MS = 15 * 60 * 1000;
const auditCache = new Map<string, AuditResult>();

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<AuditFormValues>;
    const apiKey = process.env.PAGESPEED_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        {
          error: "PAGESPEED_API_KEY is missing. Add it to .env.local before running audits.",
        },
        { status: 500 },
      );
    }

    const storeUrl = sanitizeStoreUrl(body.storeUrl ?? "");

    if (isPasswordProtectedShopifyUrl(storeUrl)) {
      return NextResponse.json(
        {
          error:
            "This store is password-protected. PageSpeed can only scan the password wall, not the actual storefront. Contact Unbound for a manual audit.",
        },
        { status: 422 },
      );
    }

    const monthlyVisitors = Number(body.monthlyVisitors);
    const averageOrderValue = Number(body.averageOrderValue);

    if (!Number.isFinite(monthlyVisitors) || monthlyVisitors <= 0) {
      return NextResponse.json(
        { error: "Monthly visitors must be a number above zero." },
        { status: 400 },
      );
    }

    if (!Number.isFinite(averageOrderValue) || averageOrderValue <= 0) {
      return NextResponse.json(
        { error: "Average order value must be a number above zero." },
        { status: 400 },
      );
    }

    const cacheKey = JSON.stringify({
      storeUrl,
      monthlyVisitors,
      averageOrderValue,
    });
    const cachedResult = auditCache.get(cacheKey);

    if (
      cachedResult?.cacheExpiresAt &&
      new Date(cachedResult.cacheExpiresAt).getTime() > Date.now()
    ) {
      return NextResponse.json({
        ...cachedResult,
        resultSource: "cached",
      });
    }

    const [desktop, mobile] = await Promise.all([
      fetchPageSpeedAudit({
        apiKey,
        strategy: "desktop",
        storeUrl,
      }),
      fetchPageSpeedAudit({
        apiKey,
        strategy: "mobile",
        storeUrl,
      }),
    ]);

    const healthScore = calculateHealthScore({
      desktopPerformance: desktop.performanceScore,
      mobilePerformance: mobile.performanceScore,
      seoScore: desktop.seoScore,
      accessibilityScore: desktop.accessibilityScore,
      bestPracticesScore: desktop.bestPracticesScore,
    });

    const payload: AuditResult = {
      auditedUrl: storeUrl,
      auditedAt: new Date().toISOString(),
      resultSource: "live",
      cacheExpiresAt: new Date(Date.now() + RESULT_CACHE_TTL_MS).toISOString(),
      healthScore,
      verdict: getScoreVerdict(healthScore),
      desktop,
      mobile,
      desktopRevenue: calculateRevenueSnapshot({
        monthlyVisitors,
        averageOrderValue,
        lcpSeconds: desktop.lcpSecondsExact,
      }),
      mobileRevenue: calculateRevenueSnapshot({
        monthlyVisitors,
        averageOrderValue,
        lcpSeconds: mobile.lcpSecondsExact,
      }),
    };

    auditCache.set(cacheKey, payload);

    return NextResponse.json(payload);
  } catch (error) {
    console.error("Audit API Failure:", error);
    const message =
      error instanceof Error ? error.message : "Audit failed. Please try again.";
    const normalized = message.toLowerCase();

    if (normalized.includes("valid store url")) {
      return NextResponse.json({ error: message }, { status: 400 });
    }

    if (normalized.includes("password") || normalized.includes("protected")) {
      return NextResponse.json({ error: message }, { status: 422 });
    }

    if (normalized.includes("quota")) {
      return NextResponse.json({ error: message }, { status: 429 });
    }

    if (normalized.includes("too long") || normalized.includes("timeout")) {
      return NextResponse.json({ error: message }, { status: 504 });
    }

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
