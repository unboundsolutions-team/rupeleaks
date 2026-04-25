interface CTABarProps {
  message: string;
}

export function CTABar({ message }: CTABarProps) {
  return (
    <div className="sticky bottom-6 z-10 mt-12 rounded-3xl border border-unboundBlue bg-unboundBlue px-8 py-6 text-white shadow-xl shadow-unboundBlue/20 transition-all duration-300">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/60 mb-1">Recommended Action</p>
          <p className="max-w-2xl text-sm font-semibold leading-relaxed">{message}</p>
        </div>
        <a
          className="inline-flex shrink-0 items-center justify-center rounded-2xl bg-white px-6 py-3.5 text-sm font-bold text-unboundBlue transition hover:scale-105 active:scale-95 shadow-lg shadow-black/10"
          href="https://unboundsolutions.in"
          rel="noreferrer"
          target="_blank"
        >
          Book Optimization Audit
        </a>
      </div>
    </div>
  );
}
