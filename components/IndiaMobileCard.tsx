import { ScoreRing } from "@/components/ScoreRing";
import type { AuditResult } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

interface IndiaMobileCardProps {
  result: AuditResult;
}

export function IndiaMobileCard({ result }: IndiaMobileCardProps) {
  return (
    <section className="surface-card p-6 md:p-10 border-unboundBlue/10 bg-zinc-50/30">
      <div className="flex items-center justify-between gap-4">
        <h2 className="section-title text-ink text-lg uppercase tracking-tight">India Mobile Diagnostics</h2>
        <span className="rounded-full bg-unboundBlue/10 border border-unboundBlue/20 px-3 py-1 text-[9px] font-bold tracking-[0.2em] text-unboundBlue uppercase">
          Region: India
        </span>
      </div>
      <div className="mt-8 grid gap-10 lg:grid-cols-[200px_1fr] lg:items-start">
        <div className="flex justify-center">
          <ScoreRing score={result.mobile.performanceScore} label="MOBILE" />
        </div>
        <div className="grid gap-4">
          <p className="section-copy text-zinc-500 font-medium leading-relaxed">
            Over 68% of Indian E-commerce traffic originates from mobile devices on 4G/5G networks. 
            This score reflects the real-world latency experienced by your core audience.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="soft-panel p-5 bg-white shadow-sm border-line/50">
              <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-1">Global Standard</p>
              <p className="text-2xl font-bold text-ink tracking-tight">
                {result.desktop.performanceScore}<span className="text-zinc-300 text-sm ml-1 font-medium">/100</span>
              </p>
            </div>
            <div className="soft-panel p-5 bg-white shadow-sm border-line/50">
              <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-1">India Network Score</p>
              <p className="text-2xl font-bold text-unboundBlue tracking-tight">
                {result.mobile.performanceScore}<span className="text-zinc-300 text-sm ml-1 font-medium">/100</span>
              </p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="soft-panel p-5 bg-white shadow-sm border-line/50">
              <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-1">Simulated Latency</p>
              <p className="text-xl font-bold text-ink">{result.mobile.lcpSeconds}s <span className="text-[10px] text-zinc-400 font-medium">LCP</span></p>
            </div>
            <div className="soft-panel p-5 bg-unboundBlue/5 border-unboundBlue/10 shadow-sm">
              <p className="text-[10px] font-bold text-unboundBlue uppercase tracking-wider mb-1">Estimated Leakage</p>
              <p className="text-xl font-bold text-unboundBlue">
                {formatCurrency(result.mobileRevenue.revenueLostMonth)}<span className="text-[10px] text-unboundBlue/60 ml-1">/MO</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
