import type { AuditResult } from "./types";

export interface Recommendation {
  id: string;
  title: string;
  description: string;
  impact: "CRITICAL" | "MODERATE" | "LOW";
  difficulty: "EASY" | "MEDIUM" | "HARD";
  category: "SPEED" | "SEO" | "UX" | "APPS";
}

export function getRecommendations(result: AuditResult): Recommendation[] {
  const recs: Recommendation[] = [];

  // 1. LCP / Image Optimization (Granular)
  if (result.mobile.lcpSeconds > 2.5) {
    recs.push({
      id: "lcp-images",
      title: "Priority LCP Loading",
      description: "Your main banner is competing with other assets. Use 'fetchpriority=high' on your LCP image and ensure it is not being lazy-loaded. This can shave off up to 1.5s in India.",
      impact: "CRITICAL",
      difficulty: "EASY",
      category: "SPEED",
    });
  }

  if (result.mobile.lcpSeconds > 4) {
    recs.push({
      id: "lcp-server-response",
      title: "Reduce TTFB / Server Latency",
      description: "Your server is taking too long to send the first byte. Reduce the number of liquid loops in your collection pages and audit your Shopify 'Theme App Extensions' for heavy server-side logic.",
      impact: "CRITICAL",
      difficulty: "HARD",
      category: "SPEED",
    });
  }

  // 2. TBT / Script Bloat (Granular)
  if (result.mobile.tbtMilliseconds > 500) {
    recs.push({
      id: "tbt-third-party",
      title: "Offload Third-Party Scripts",
      description: "Non-critical apps like heatmaps or secondary trackers are freezing the browser. Delay these scripts until after the window 'load' event or use a Partytown-style offloading.",
      impact: "CRITICAL",
      difficulty: "MEDIUM",
      category: "APPS",
    });
  }

  // 3. CLS / Layout Shift (Granular)
  if (result.mobile.cls > 0.1) {
    recs.push({
      id: "cls-fonts",
      title: "Standardize Font Loading",
      description: "Your custom fonts are causing a layout jump. Use 'font-display: swap' and ensure your system fallback font has similar dimensions to prevent buttons from shifting during load.",
      impact: "MODERATE",
      difficulty: "EASY",
      category: "UX",
    });
  }

  // 4. FCP / First Paint
  if (result.mobile.fcpSeconds > 2) {
    recs.push({
      id: "fcp-css",
      title: "Inline Critical CSS",
      description: "The browser is waiting for large CSS files before showing anything. Inline the CSS needed for above-the-fold content directly into your <head> to speed up initial paint.",
      impact: "MODERATE",
      difficulty: "MEDIUM",
      category: "SPEED",
    });
  }

  // 5. SEO / Mobile Specific
  if (result.mobile.seoScore < 95) {
    recs.push({
      id: "seo-targets",
      title: "Optimize Tap Targets",
      description: "Interactive elements are too small or too close together. This negatively impacts both SEO and user conversion on mobile devices.",
      impact: "LOW",
      difficulty: "EASY",
      category: "SEO",
    });
  }

  // 6. India Mobile Specific
  if (result.mobile.performanceScore < 50) {
    recs.push({
      id: "india-mobile",
      title: "Lightweight Mobile Theme",
      description: "Your store is struggling on Indian mobile networks. Consider a 'mobile-first' theme approach or reducing the number of heavy video elements on the homepage.",
      impact: "CRITICAL",
      difficulty: "HARD",
      category: "SPEED",
    });
  }

  return recs.sort((a, b) => {
    const impactOrder = { CRITICAL: 0, MODERATE: 1, LOW: 2 };
    return impactOrder[a.impact] - impactOrder[b.impact];
  });
}
