import { MetricRow } from "@/components/MetricRow";
import type { AuditResult } from "@/lib/types";

interface ResultsSummaryProps {
  result: AuditResult;
}

export function ResultsSummary({ result }: ResultsSummaryProps) {
  return (
    <section className="surface-card p-6 md:p-10">
      <h2 className="section-title text-ink mb-2">Technical Diagnostic Details</h2>
      <p className="section-copy max-w-2xl text-zinc-400 font-medium">
        Granular performance metrics used to generate the revenue leakage model. 
        Desktop metrics provide global benchmarking, while India Mobile metrics emulate 
        Tier-1/Tier-2 network conditions.
      </p>
      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        <div className="space-y-4">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400 border-b border-line pb-2">
            Desktop Environment
          </p>
          <div className="grid gap-2">
            <MetricRow label="Largest Contentful Paint (LCP)" value={`${result.desktop.lcpSeconds}s`} />
            <MetricRow label="Total Blocking Time (TBT)" value={`${result.desktop.tbtMilliseconds}ms`} />
            <MetricRow label="Cumulative Layout Shift (CLS)" value={String(result.desktop.cls)} />
            <MetricRow label="First Contentful Paint (FCP)" value={`${result.desktop.fcpSeconds}s`} />
            <MetricRow label="Search Optimization (SEO)" value={`${result.desktop.seoScore}/100`} />
            <MetricRow label="Accessibility Compliance" value={`${result.desktop.accessibilityScore}/100`} />
          </div>
        </div>
        <div className="space-y-4">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-unboundBlue border-b border-unboundBlue/20 pb-2">
            India Mobile View
          </p>
          <div className="grid gap-2">
            <MetricRow label="Largest Contentful Paint (LCP)" value={`${result.mobile.lcpSeconds}s`} />
            <MetricRow label="Total Blocking Time (TBT)" value={`${result.mobile.tbtMilliseconds}ms`} />
            <MetricRow label="Cumulative Layout Shift (CLS)" value={String(result.mobile.cls)} />
            <MetricRow label="First Contentful Paint (FCP)" value={`${result.mobile.fcpSeconds}s`} />
            <MetricRow label="Search Optimization (SEO)" value={`${result.mobile.seoScore}/100`} />
            <MetricRow label="Accessibility Compliance" value={`${result.mobile.accessibilityScore}/100`} />
          </div>
        </div>
      </div>
    </section>
  );
}
