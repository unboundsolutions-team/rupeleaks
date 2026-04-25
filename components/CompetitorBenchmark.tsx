import type { AuditResult } from "@/lib/types";

interface CompetitorBenchmarkProps {
  result: AuditResult;
}

const TOP_BRANDS = [
  { name: "boAt Lifestyle", lcp: 1.4, industry: "Electronics" },
  { name: "Mamaearth", lcp: 1.7, industry: "Beauty & Care" },
  { name: "Lenskart", lcp: 1.9, industry: "Accessories" },
  { name: "Sugar Cosmetics", lcp: 2.2, industry: "Beauty" },
];

export function CompetitorBenchmark({ result }: CompetitorBenchmarkProps) {
  const storeLcp = result.mobile.lcpSeconds;
  
  return (
    <section className="surface-card p-6 md:p-10 border-unboundTeal/10 bg-zinc-50/30">
      <div className="flex items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="section-title text-ink text-lg uppercase tracking-tight">Peer Benchmarking</h2>
          <p className="mt-2 text-xs text-zinc-500 font-medium">Comparing your mobile LCP against top Indian D2C leaders.</p>
        </div>
        <span className="rounded-full bg-unboundTeal/10 border border-unboundTeal/20 px-3 py-1 text-[9px] font-bold tracking-[0.2em] text-unboundTeal uppercase text-center">
          Market Data
        </span>
      </div>

      <div className="grid gap-4">
        {TOP_BRANDS.map((brand) => {
          const isSlower = storeLcp > brand.lcp;
          const diff = Math.abs(storeLcp - brand.lcp).toFixed(1);
          
          return (
            <div key={brand.name} className="soft-panel p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 border-line/50 bg-white">
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-50 border border-line">
                  <span className="font-bold text-ink text-xs">{brand.name.charAt(0)}</span>
                </div>
                <div>
                  <p className="font-bold text-sm text-ink">{brand.name}</p>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">{brand.industry}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-6 justify-between md:justify-end w-full md:w-auto">
                <div className="text-left md:text-right">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-1">Mobile LCP</p>
                  <p className="font-mono text-sm font-bold text-ink">{brand.lcp}s</p>
                </div>
                
                <div className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest ${isSlower ? 'bg-critical/10 text-critical' : 'bg-success/10 text-success'}`}>
                  {isSlower ? `+${diff}s SLOWER` : `-${diff}s FASTER`}
                </div>
              </div>
            </div>
          );
        })}
        
        <div className="soft-panel p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 border-unboundBlue/30 bg-unboundBlue/5 mt-2 shadow-glow">
          <div className="flex items-center gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-unboundBlue text-white shadow-lg shadow-unboundBlue/20">
              <span className="font-bold text-xs">YOU</span>
            </div>
            <div className="overflow-hidden">
              <p className="font-bold text-sm text-ink truncate max-w-[200px]">{result.auditedUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}</p>
              <p className="text-[10px] font-bold uppercase tracking-widest text-unboundBlue">Your Store</p>
            </div>
          </div>
          <div className="flex items-center gap-6 justify-between md:justify-end w-full md:w-auto">
            <div className="text-left md:text-right">
              <p className="text-[10px] font-bold uppercase tracking-widest text-unboundBlue mb-1">Mobile LCP</p>
              <p className="font-mono text-sm font-bold text-unboundBlue">{storeLcp}s</p>
            </div>
            <div className="px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest bg-unboundBlue text-white shadow-md">
              CURRENT
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
