export type ScoreVerdict = "CRITICAL" | "NEEDS_WORK" | "GOOD";

export interface AuditFormValues {
  storeUrl: string;
  monthlyVisitors: number;
  averageOrderValue: number;
}

export interface LighthouseSnapshot {
  performanceScore: number;
  seoScore: number;
  accessibilityScore: number;
  bestPracticesScore: number;
  lcpSeconds: number;
  lcpSecondsExact: number;
  tbtMilliseconds: number;
  cls: number;
  fcpSeconds: number;
}

export interface RevenueSnapshot {
  currentRevenue: number;
  potentialRevenue: number;
  revenueLostMonth: number;
  revenueLostYear: number;
  confidenceLevel: number; // 0 to 100
  marginOfError: number; // percentage
}

export interface AuditResult {
  auditedUrl: string;
  auditedAt: string;
  resultSource: "live" | "cached";
  cacheExpiresAt?: string;
  healthScore: number;
  verdict: ScoreVerdict;
  desktop: LighthouseSnapshot;
  mobile: LighthouseSnapshot;
  desktopRevenue: RevenueSnapshot;
  mobileRevenue: RevenueSnapshot;
}

export interface AuditApiError {
  error: string;
}
