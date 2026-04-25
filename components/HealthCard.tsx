import { MetricRow } from "@/components/MetricRow";
import { ScoreRing } from "@/components/ScoreRing";
import { getVerdictLabel } from "@/lib/scoreCalc";
import type { AuditResult } from "@/lib/types";

interface HealthCardProps {
  result: AuditResult;
}

export function HealthCard({ result }: HealthCardProps) {
  return (
    <section className="surface-card p-6 md:p-10">
      <h2 className="section-title text-ink">Store Health Analysis</h2>
      <div className="mt-8 grid gap-10 lg:grid-cols-[200px_1fr] lg:items-start">
        <div className="flex flex-col items-center gap-4">
          <ScoreRing score={result.healthScore} label="OVERALL" />
          <span className="rounded-full bg-zinc-50 border border-line px-4 py-1.5 text-[10px] font-bold tracking-[0.15em] text-zinc-500 uppercase">
            VERDICT: {getVerdictLabel(result.verdict)}
          </span>
          <p className="text-center text-[11px] leading-5 text-zinc-400 font-medium px-2">
            Weighted across speed, SEO, accessibility, and best practices.
          </p>
        </div>
        <div className="grid gap-3">
          <MetricRow label="India Mobile Performance" value={`${result.mobile.performanceScore}/100`} />
          <MetricRow label="Desktop Performance" value={`${result.desktop.performanceScore}/100`} />
          <MetricRow label="Search Engine Optimization" value={`${result.desktop.seoScore}/100`} />
          <MetricRow label="Accessibility Standard" value={`${result.desktop.accessibilityScore}/100`} />
          <MetricRow
            label="Best Practices Score"
            value={`${result.desktop.bestPracticesScore}/100`}
          />
          <div className="grid grid-cols-2 gap-3 mt-2">
            <div className="soft-panel p-4 text-center">
              <p className="text-[10px] font-bold text-zinc-400 uppercase mb-1">Mobile LCP</p>
              <p className="text-lg font-bold text-ink">{result.mobile.lcpSeconds}s</p>
            </div>
            <div className="soft-panel p-4 text-center">
              <p className="text-[10px] font-bold text-zinc-400 uppercase mb-1">Desktop LCP</p>
              <p className="text-lg font-bold text-ink">{result.desktop.lcpSeconds}s</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
