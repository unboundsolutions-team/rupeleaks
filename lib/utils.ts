export function formatCurrency(value: number): string {
  return `Rs. ${new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  }).format(value)}`;
}

export function sanitizeStoreUrl(rawValue: string): string {
  const normalized = rawValue.trim().startsWith("http")
    ? rawValue.trim()
    : `https://${rawValue.trim()}`;
  const url = new URL(normalized);

  if (!["http:", "https:"].includes(url.protocol)) {
    throw new Error("Please enter a valid store URL.");
  }

  if (!url.hostname.includes(".")) {
    throw new Error("Please enter a valid store URL.");
  }

  return url.toString();
}

export function isPasswordProtectedShopifyUrl(rawValue: string): boolean {
  try {
    const url = new URL(rawValue);
    // Shopify usually redirects to /password or has it in the path
    return url.pathname === "/password" || url.pathname.startsWith("/password/");
  } catch {
    return false;
  }
}

export function getCtaMessage(score: number, revenueLostMonth: number): string {
  if (score < 50) {
    return "Your store is critically slow. Unbound can help fix this in 14 days.";
  }

  if (score < 80) {
    return `You are leaving ${formatCurrency(revenueLostMonth)} on the table every month. Unbound can help recover it.`;
  }

  return "Good start. Unbound can push this toward a 95+ score before peak season.";
}

export function formatAuditTimestamp(value: string): string {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export function getRevenueDelta(currentRevenue: number, potentialRevenue: number): string {
  return formatCurrency(Math.max(0, potentialRevenue - currentRevenue));
}

export function getPrimaryRevenueLeakage(input: {
  desktopRevenueLostMonth: number;
  mobileRevenueLostMonth: number;
}): number {
  return Math.max(input.desktopRevenueLostMonth, input.mobileRevenueLostMonth);
}
