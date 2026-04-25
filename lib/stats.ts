const AUDITS_BASE = 300000;
const MERCHANTS_BASE = 10000;

export function getGlobalStats() {
  if (typeof window === "undefined") {
    return { audits: AUDITS_BASE, merchants: MERCHANTS_BASE };
  }

  const storedAudits = window.localStorage.getItem("rupeeleaks:stats:audits");
  const auditIncrement = storedAudits ? parseInt(storedAudits, 10) : 0;

  return {
    audits: AUDITS_BASE + auditIncrement,
    merchants: MERCHANTS_BASE,
  };
}

export function incrementAuditCount() {
  if (typeof window === "undefined") return;

  const storedAudits = window.localStorage.getItem("rupeeleaks:stats:audits");
  const currentIncrement = storedAudits ? parseInt(storedAudits, 10) : 0;
  window.localStorage.setItem("rupeeleaks:stats:audits", (currentIncrement + 1).toString());
}
