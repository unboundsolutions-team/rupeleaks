interface ScoreRingProps {
  score: number;
  label: string;
}

export function ScoreRing({ score, label }: ScoreRingProps) {
  const color = score < 50 ? "#FF5E5A" : score < 80 ? "#00F2FF" : "#00E6C4";
  const circumference = 2 * Math.PI * 52;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative flex h-36 w-36 items-center justify-center">
      <svg className="h-36 w-36 -rotate-90" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r="52" stroke="#1E1E24" strokeWidth="10" fill="none" />
        <circle
          cx="60"
          cy="60"
          r="52"
          stroke={color}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          strokeWidth="10"
          fill="none"
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <p className="font-mono text-4xl font-bold leading-none text-white">{score}</p>
        <p className="mt-2 font-mono text-[9px] font-bold uppercase tracking-[0.25em] text-zinc-500">
          {label}
        </p>
      </div>
    </div>
  );
}
