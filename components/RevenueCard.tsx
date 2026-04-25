import { RevenueChart } from "@/components/RevenueChart";
import type { AuditResult } from "@/lib/types";
import {
  formatCurrency,
  getPrimaryRevenueLeakage,
  getRevenueDelta,
} from "@/lib/utils";

interface RevenueCardProps {
  result: AuditResult;
}

export function RevenueCard({ result }: RevenueCardProps) {
  const primaryLeakage = getPrimaryRevenueLeakage({
    desktopRevenueLostMonth: result.desktopRevenue.revenueLostMonth,
    mobileRevenueLostMonth: result.mobileRevenue.revenueLostMonth,
  });

  return (
    <section className="surface-card p-6 md:p-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <h2 className="section-title text-zinc-400 text-xs font-bold uppercase tracking-widest mb-4">Risk Assessment Snapshot</h2>
          <p className="text-4xl font-extrabold text-ink tracking-tight">
            {formatCurrency(primaryLeakage)}<span className="text-zinc-300 text-lg ml-2 font-bold uppercase tracking-widest">/ Month</span>
          </p>
          <p className="mt-3 text-[11px] font-bold text-zinc-400 uppercase tracking-[0.1em]">
            Highest probability revenue leakage across current benchmarks
          </p>
        </div>
        <div className="flex flex-col items-end text-right">
          <p className="text-[10px] font-bold text-unboundBlue uppercase tracking-widest mb-1">Annual Projected Loss</p>
          <p className="text-2xl font-bold text-unboundBlue">
            {formatCurrency(primaryLeakage * 12)}
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 mb-10">
        <div className="soft-panel p-6 border-line/40">
          <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-2">Global Desktop Leakage</p>
          <p className="text-xl font-bold text-ink mb-3">
            {formatCurrency(result.desktopRevenue.revenueLostMonth)}
          </p>
          <div className="h-1 w-full bg-zinc-100 rounded-full overflow-hidden">
            <div className="h-full bg-zinc-300 w-1/3" />
          </div>
        </div>
        <div className="soft-panel p-6 border-unboundBlue/10 bg-unboundBlue/5">
          <p className="text-[10px] font-bold text-unboundBlue uppercase tracking-wider mb-2">India Mobile Leakage</p>
          <p className="text-xl font-bold text-unboundBlue mb-3">
            {formatCurrency(result.mobileRevenue.revenueLostMonth)}
          </p>
          <div className="h-1 w-full bg-unboundBlue/10 rounded-full overflow-hidden">
            <div className="h-full bg-unboundBlue w-2/3 shadow-glow" />
          </div>
        </div>
      </div>

      <div className="mt-10 rounded-3xl overflow-hidden border border-line/50 p-6 bg-zinc-50/50">
        <RevenueChart
          currentRevenue={result.mobileRevenue.currentRevenue}
          potentialRevenue={result.mobileRevenue.potentialRevenue}
        />
      </div>

      <div className="mt-8 flex flex-col md:flex-row gap-6 items-start md:items-center justify-between border-t border-line pt-8">
        <p className="text-[11px] font-medium leading-relaxed text-zinc-400 max-w-xl">
          Statistical models indicate a conversion delta of <strong>{result.mobile.lcpSeconds}s</strong> (Mobile) vs <strong>{result.desktop.lcpSeconds}s</strong> (Desktop) 
          directly impacting checkout completion rates for Indian consumers.
        </p>
        <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-zinc-300">
          Google Performance Core V12.4
        </p>
      </div>
    </section>
  );
}
