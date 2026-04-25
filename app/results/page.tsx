"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { CTABar } from "@/components/CTABar";
import { HealthCard } from "@/components/HealthCard";
import { IndiaMobileCard } from "@/components/IndiaMobileCard";
import { LoadingState } from "@/components/LoadingState";
import { RecommendationsCard } from "@/components/RecommendationsCard";
import { RevenueCard } from "@/components/RevenueCard";
import { ResultsSummary } from "@/components/ResultsSummary";
import { CompetitorBenchmark } from "@/components/CompetitorBenchmark";
import type { AuditResult } from "@/lib/types";
import { getRecommendations } from "@/lib/recommendations";
import {
  formatAuditTimestamp,
  getCtaMessage,
  getPrimaryRevenueLeakage,
} from "@/lib/utils";

export default function ResultsPage() {
  const [result, setResult] = useState<AuditResult | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    const stored = window.sessionStorage.getItem("rupeeleaks:last-audit");

    if (!stored) {
      setLoadError("No completed audit found yet. Run a store scan from the homepage first.");
      return;
    }

    try {
      const parsed = JSON.parse(stored) as Partial<AuditResult>;

      if (
        !parsed ||
        typeof parsed.auditedUrl !== "string" ||
        typeof parsed.auditedAt !== "string" ||
        typeof parsed.healthScore !== "number"
      ) {
        throw new Error("Stored audit result is incomplete.");
      }

      setResult(parsed as AuditResult);
    } catch {
      setLoadError("The last audit result could not be read. Please scan the store again.");
    }
  }, []);

  if (!result && loadError) {
    return (
      <main className="mx-auto min-h-screen w-full max-w-4xl px-6 py-16">
        <section className="surface-card p-8">
          <p className="eyebrow">Audit Results</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-ink">
            No live audit result to show
          </h1>
          <p className="mt-4 max-w-2xl text-zinc-600">{loadError}</p>
          <Link
            className="mt-6 inline-flex rounded-2xl bg-amber px-5 py-3 text-sm font-semibold text-white"
            href="/"
          >
            Go back and scan a store
          </Link>
        </section>
      </main>
    );
  }

  if (!result) {
    return (
      <main className="mx-auto min-h-screen w-full max-w-4xl px-6 py-16">
        <section className="surface-card p-8">
          <LoadingState
            active
            label="Preparing the latest audit result and rendering the performance cards."
          />
        </section>
      </main>
    );
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-6xl px-6 py-16">
      <div className="space-y-6">
        <header className="surface-card p-8">
          <p className="eyebrow">Audit Results</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-ink">
            Leak report for {result.auditedUrl}
          </h1>
          <p className="mt-4 max-w-3xl text-zinc-600">
            This combines the desktop benchmark, the India-facing mobile view,
            and the revenue leakage estimate from the current speed profile.
          </p>
          <p className="mt-3 text-sm text-zinc-500">
            Audited on {formatAuditTimestamp(result.auditedAt)}
          </p>
          <p className="mt-2 text-sm text-zinc-500">
            {result.resultSource === "cached"
              ? "Showing a cached result to keep repeat scans stable for the same store."
              : "Showing a fresh live result from the latest PageSpeed scan."}
          </p>
          <p className="mt-2 text-sm text-zinc-500">
            Once scanned, repeat runs on the same store stay stable for 15 minutes.
          </p>
          <Link
            className="mt-5 inline-flex rounded-2xl border border-line px-4 py-3 text-sm font-medium text-zinc-700 transition hover:border-amber hover:text-amber"
            href="/"
          >
            Scan another store
          </Link>
        </header>

        <HealthCard result={result} />
        <RevenueCard result={result} />
        <IndiaMobileCard result={result} />
        <CompetitorBenchmark result={result} />
        <RecommendationsCard recommendations={getRecommendations(result)} />
        <ResultsSummary result={result} />

        <section className="surface-card p-8 md:p-10 border-line bg-zinc-50/30">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-4 w-1 bg-unboundBlue rounded-full" />
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-ink">Statistical Methodology</h2>
          </div>
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <h3 className="text-[10px] font-bold text-unboundBlue uppercase mb-3 tracking-wider">Revenue Modeling Logic</h3>
              <p className="text-[11px] leading-6 text-zinc-500 font-medium">
                Our engine utilizes the <strong>Google/Deloitte &quot;Milliseconds Make Money&quot;</strong> framework. 
                Data confirms a 7% average conversion delta for every 0.1s mobile speed variance. 
                We apply a conservative 7% coefficient per 1.0s LCP deviation from the 2.5s ideal.
              </p>
            </div>
            <div>
              <h3 className="text-[10px] font-bold text-unboundBlue uppercase mb-3 tracking-wider">Confidence Parameters</h3>
              <div className="flex items-center gap-4 mb-4 bg-white p-3 rounded-xl border border-line/50">
                <div className="flex-1 bg-zinc-100 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-unboundBlue shadow-glow" 
                    style={{ width: `${result.mobileRevenue.confidenceLevel}%` }}
                  />
                </div>
                <span className="text-[10px] font-bold text-ink">{result.mobileRevenue.confidenceLevel}% Match</span>
              </div>
              <p className="text-[11px] leading-6 text-zinc-500 font-medium">
                Analysis includes a <strong>±{result.mobileRevenue.marginOfError}% variance</strong>. 
                Precision is dynamically adjusted based on network jitter and third-party script execution complexity.
              </p>
            </div>
          </div>
        </section>

        <CTABar
          message={getCtaMessage(
            result.healthScore,
            getPrimaryRevenueLeakage({
              desktopRevenueLostMonth: result.desktopRevenue.revenueLostMonth,
              mobileRevenueLostMonth: result.mobileRevenue.revenueLostMonth,
            }),
          )}
        />
      </div>
    </main>
  );
}
