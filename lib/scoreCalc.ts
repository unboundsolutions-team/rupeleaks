import type { ScoreVerdict } from "@/lib/types";

export function calculateHealthScore(input: {
  desktopPerformance: number;
  mobilePerformance: number;
  seoScore: number;
  accessibilityScore: number;
  bestPracticesScore: number;
}): number {
  // We average desktop and mobile performance, but mobile usually matters more for India.
  // 25% mobile perf, 15% desktop perf, 25% seo, 20% accessibility, 15% best practices.
  const weightedScore =
    input.mobilePerformance * 0.25 +
    input.desktopPerformance * 0.15 +
    input.seoScore * 0.25 +
    input.accessibilityScore * 0.2 +
    input.bestPracticesScore * 0.15;

  return Math.round(weightedScore);
}

export function getScoreVerdict(score: number): ScoreVerdict {
  if (score < 50) {
    return "CRITICAL";
  }

  if (score < 80) {
    return "NEEDS_WORK";
  }

  return "GOOD";
}

export function getVerdictLabel(verdict: ScoreVerdict): string {
  if (verdict === "NEEDS_WORK") {
    return "NEEDS WORK";
  }

  return verdict;
}
