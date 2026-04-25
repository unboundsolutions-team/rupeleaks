import { Recommendation } from "@/lib/recommendations";

interface RecommendationsCardProps {
  recommendations: Recommendation[];
}

export function RecommendationsCard({ recommendations }: RecommendationsCardProps) {
  if (recommendations.length === 0) {
    return (
      <section className="surface-card p-6 md:p-7">
        <h2 className="section-title">Smart Fix Recommendations</h2>
        <div className="mt-6 flex flex-col items-center justify-center py-10 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-600">
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5 13l4 4L19 7"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              />
            </svg>
          </div>
          <p className="mt-4 text-lg font-semibold text-ink">Excellent Health!</p>
          <p className="mt-1 text-sm text-zinc-500">
            No major leaks found. Your store is optimized for speed and UX.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="surface-card p-6 md:p-7">
      <h2 className="section-title text-amber">Smart Fix Recommendations</h2>
      <p className="section-copy mt-2">
        Based on your audit results, prioritize these fixes to recover lost revenue.
      </p>
      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        {recommendations.map((rec) => (
          <div
            className="flex flex-col rounded-2xl border border-line p-5 transition-all hover:border-amber/30"
            key={rec.id}
          >
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase ${
                  rec.impact === "CRITICAL"
                    ? "bg-critical/10 text-critical"
                    : rec.impact === "MODERATE"
                      ? "bg-amber/10 text-amber"
                      : "bg-blue-100 text-blue-600"
                }`}
              >
                {rec.impact} Impact
              </span>
              <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] font-bold tracking-wider text-zinc-500 uppercase">
                {rec.difficulty} Difficulty
              </span>
              <span className="ml-auto text-[10px] font-semibold text-zinc-400 uppercase tracking-[0.15em]">
                {rec.category}
              </span>
            </div>
            <h3 className="text-base font-bold text-ink">{rec.title}</h3>
            <p className="mt-2 text-sm leading-6 text-zinc-600">
              {rec.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
