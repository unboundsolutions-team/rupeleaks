"use client";

import { useEffect, useState } from "react";
import { getGlobalStats } from "@/lib/stats";

interface StatsHUDProps {
  mobile?: boolean;
}

export default function StatsHUD({ mobile = false }: StatsHUDProps) {
  const [stats, setStats] = useState({ audits: 300000, merchants: 10000 });

  useEffect(() => {
    setStats(getGlobalStats());
  }, []);

  if (mobile) {
    return (
      <div className="md:hidden grid grid-cols-2 gap-4">
        <div className="soft-panel p-4 flex flex-col items-center justify-center text-center">
          <span className="text-[8px] font-bold text-zinc-400 uppercase mb-1 tracking-wider">Verified Merchants</span>
          <span className="text-sm font-bold text-ink">
            {stats.merchants.toLocaleString("en-IN")}+
          </span>
        </div>
        <div className="soft-panel p-4 flex flex-col items-center justify-center text-center">
          <span className="text-[8px] font-bold text-zinc-400 uppercase mb-1 tracking-wider">Neural Audits</span>
          <span className="text-sm font-bold text-unboundBlue">
            {stats.audits.toLocaleString("en-IN")}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-8">
      <div className="hidden flex-col items-end md:flex text-right">
        <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest">Merchant Network</span>
        <span className="text-sm font-bold text-ink tracking-wider">
          {stats.merchants.toLocaleString("en-IN")}+
        </span>
      </div>
      <div className="hidden flex-col items-end md:flex text-right">
        <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest">Neural Audits</span>
        <span className="text-sm font-bold text-unboundBlue tracking-wider">
          {stats.audits.toLocaleString("en-IN")}
        </span>
      </div>
    </div>
  );
}
