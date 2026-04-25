interface LoadingStateProps {
  active?: boolean;
  label?: string;
}

export function LoadingState({
  active = false,
  label = "Scanning your store...",
}: LoadingStateProps) {
  return (
    <div className="soft-panel p-5 border-unboundBlue/10 bg-[#F8FAFC]">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[10px] font-bold uppercase tracking-widest text-ink">
          {active ? "Diagnostics Active" : "Audit Engine Ready"}
        </p>
        <span className="rounded-full bg-unboundBlue/10 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.15em] text-unboundBlue animate-pulse">
          {active ? "Live" : "Standby"}
        </span>
      </div>
      <div className="mt-4 h-1 overflow-hidden rounded-full bg-zinc-200">
        <div
          className={`h-full rounded-full bg-unboundBlue shadow-glow transition-all duration-700 ${
            active ? "w-2/3" : "w-1/3"
          }`}
        />
      </div>
      <p className="mt-4 text-[10px] font-medium leading-6 text-zinc-500 uppercase tracking-tight">{label}</p>
      <div className="mt-4 grid gap-3 text-[10px] font-bold">
        <div className="flex items-center gap-3 text-zinc-400">
          <span className="h-1.5 w-1.5 rounded-full bg-unboundBlue" />
          <span className="uppercase tracking-wider">Target Validation Complete</span>
        </div>
        <div className="flex items-center gap-3 text-zinc-400">
          <span className={`h-1.5 w-1.5 rounded-full ${active ? "bg-unboundBlue animate-pulse" : "bg-zinc-200"}`} />
          <span className="uppercase tracking-wider">Multi-Threaded Benchmark</span>
        </div>
        <div className="flex items-center gap-3 text-zinc-400">
          <span className={`h-1.5 w-1.5 rounded-full bg-zinc-200`} />
          <span className="uppercase tracking-wider">Leak Calculation Logic</span>
        </div>
      </div>
    </div>
  );
}
