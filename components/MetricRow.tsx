interface MetricRowProps {
  label: string;
  value: string;
}

export function MetricRow({ label, value }: MetricRowProps) {
  return (
    <div className="soft-panel flex items-center justify-between gap-4 px-5 py-3 border-line/40 bg-zinc-50/50">
      <span className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider">{label}</span>
      <span className="font-mono text-xs font-bold text-ink bg-white px-3 py-1 rounded-lg shadow-sm border border-line/30">{value}</span>
    </div>
  );
}
