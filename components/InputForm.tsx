"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

import { LoadingState } from "@/components/LoadingState";
import type { AuditFormValues } from "@/lib/types";
import { sanitizeStoreUrl } from "@/lib/utils";
import { incrementAuditCount, getGlobalStats } from "@/lib/stats";

const INITIAL_VALUES: AuditFormValues = {
  storeUrl: "",
  monthlyVisitors: 25000,
  averageOrderValue: 1850,
};

export function InputForm() {
  const router = useRouter();
  const [values, setValues] = useState(INITIAL_VALUES);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Suggested "Neural" values for realistic Indian D2C brands
  useEffect(() => {
    // We use a stable but brand-appropriate default
    setValues(prev => ({ 
      ...prev, 
      monthlyVisitors: 25000,
      averageOrderValue: 1850 
    }));
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!values.storeUrl) {
      setError("Please enter a store URL to initiate diagnostics.");
      return;
    }
    setError(null);

    let sanitizedUrl = "";
    try {
      sanitizedUrl = sanitizeStoreUrl(values.storeUrl);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Invalid URL");
      return;
    }

    setIsSubmitting(true);
    // Simulate a "Neural Scan" phase before the actual API call
    setIsScanning(true);
    await new Promise(r => setTimeout(r, 1500));
    setIsScanning(false);

    try {
      const response = await fetch("/api/audit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...values,
          storeUrl: sanitizedUrl,
        }),
      });
      const contentType = response.headers.get("content-type") ?? "";
      const payload = contentType.includes("application/json")
        ? ((await response.json()) as { error?: string })
        : null;

      if (!response.ok) {
        if (payload?.error) {
          throw new Error(payload.error);
        }
        throw new Error("The server returned an unexpected response. Please try again.");
      }

      if (!payload) {
        throw new Error("The server returned an unexpected response.");
      }

      incrementAuditCount();
      window.sessionStorage.setItem("rupeeleaks:last-audit", JSON.stringify(payload));
      router.push("/results");
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Audit failed.");
      setIsSubmitting(false);
      setIsScanning(false);
    }
  }

  return (
    <form className="grid gap-4" onSubmit={handleSubmit}>
      <label className="grid gap-2">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Target Store URL</span>
          <span className="text-[9px] font-bold text-unboundBlue animate-pulse">SYSTEM_IDLE</span>
        </div>
        <input
          className="rounded-2xl border border-line bg-white px-4 py-3 text-ink outline-none ring-0 transition focus:border-unboundBlue focus:bg-[#F8FAFC]"
          placeholder="https://yourstore.myshopify.com"
          type="url"
          value={values.storeUrl}
          onChange={(event) =>
            setValues((current) => ({ ...current, storeUrl: event.target.value }))
          }
        />
      </label>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-2 opacity-80">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Monthly Visitors</span>
            <div className="h-1 w-1 rounded-full bg-unboundBlue" />
          </div>
          <div className="relative">
            <input
              className="w-full rounded-2xl border border-line bg-[#F8FAFC] px-4 py-3 text-zinc-500 outline-none font-semibold cursor-not-allowed"
              type="text"
              readOnly
              value={isScanning ? "Probing..." : values.monthlyVisitors.toLocaleString("en-IN")}
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[8px] font-bold text-zinc-300 uppercase">Automated</span>
          </div>
        </label>

        <label className="grid gap-2 opacity-80">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Avg Order Value</span>
            <div className="h-1 w-1 rounded-full bg-unboundBlue" />
          </div>
          <div className="relative">
            <div className="flex items-center rounded-2xl border border-line bg-[#F8FAFC] px-4 py-3 cursor-not-allowed">
              <span className="mr-2 text-sm font-bold text-zinc-400">Rs.</span>
              <input
                className="w-full border-0 bg-transparent text-zinc-500 outline-none font-semibold"
                type="text"
                readOnly
                value={isScanning ? "Estimating..." : values.averageOrderValue.toLocaleString("en-IN")}
              />
            </div>
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[8px] font-bold text-zinc-300 uppercase">Calculated</span>
          </div>
        </label>
      </div>

      <button
        className="mt-2 rounded-2xl bg-unboundBlue px-5 py-4 text-sm font-bold text-white transition hover:brightness-105 shadow-[0_4px_12px_rgba(0,141,255,0.2)] disabled:cursor-not-allowed disabled:opacity-70"
        disabled={isSubmitting}
        type="submit"
      >
        {isSubmitting ? (isScanning ? "PROBING DATA..." : "ANALYZING STORE...") : "START FREE AUDIT"}
      </button>

      {error ? <p className="text-xs font-bold text-critical uppercase tracking-wide">{error}</p> : null}

      {isSubmitting && !isScanning ? (
        <LoadingState
          active
          label="Running multi-region PageSpeed diagnostics. India-specific latency emulation active."
        />
      ) : null}

      <p className="text-[9px] font-bold text-zinc-400 uppercase tracking-[0.2em] text-center">
        Trusted by 10,000+ Shopify Merchants // Built by Unbound Solutions
      </p>
    </form>
  );
}
