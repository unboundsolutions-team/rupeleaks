"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { InputForm } from "@/components/InputForm";

const StatsHUD = dynamic(() => import("@/components/StatsHUD"), { ssr: false });

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-6 py-12">
      <header className="mb-16 flex items-center justify-between border-b border-line pb-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-unboundBlue shadow-lg shadow-unboundBlue/20">
            <span className="font-mono text-lg font-black text-white">U</span>
          </div>
          <div>
            <h2 className="text-sm font-bold tracking-tight text-ink">Unbound Solutions</h2>
            <p className="text-[9px] font-bold uppercase tracking-widest text-unboundBlue">Performance Core</p>
          </div>
        </div>
        <StatsHUD />
      </header>

      <section className="grid w-full gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col justify-center"
        >
          <p className="eyebrow mb-4">India&apos;s Leading Performance Audit</p>
          <h1 className="text-4xl font-extrabold tracking-tight text-ink md:text-6xl lg:leading-[1.1]">
            Spot the leak.<br />
            <span className="text-unboundBlue">Hit your peak.</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-8 text-zinc-500">
            Get an enterprise-grade Shopify audit in seconds. We analyze your 
            store&apos;s performance across India&apos;s unique mobile network conditions 
            to estimate your true revenue leakage.
          </p>
          
          <div className="mt-12 grid grid-cols-3 gap-6 border-t border-line pt-8">
            <div>
              <p className="text-2xl font-bold text-ink text-unboundBlue uppercase tracking-tighter">V12.4</p>
              <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Lighthouse Core</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-ink">REAL-TIME</p>
              <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Network Probe</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-ink">EN-IN</p>
              <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Locale Optimized</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="surface-card p-8 md:p-10 border-unboundBlue/10 bg-white/50 backdrop-blur-sm"
        >
          <div className="mb-8 flex items-center gap-3">
            <div className="h-2 w-2 rounded-full bg-success" />
            <p className="text-xs font-bold uppercase tracking-widest text-zinc-400">Audit Engine Online</p>
          </div>
          
          <InputForm />
          
          <div className="mt-8 rounded-2xl bg-zinc-50 p-4 border border-line">
            <p className="text-[10px] font-bold leading-5 text-zinc-500">
              <span className="text-unboundBlue mr-1">NOTE:</span> 
              Diagnostics are run in real-time. No data is stored or shared. 
              The audit respects all Shopify API rate limits and security protocols.
            </p>
          </div>
        </motion.div>
      </section>

      <footer className="mt-20 flex flex-wrap items-center justify-center gap-x-12 gap-y-6 border-t border-line pt-10 opacity-50 grayscale transition-opacity hover:opacity-100">
        <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-400">Verified Integrity</span>
        <div className="flex gap-8 items-center">
          <div className="h-4 w-24 bg-zinc-200 rounded animate-pulse" />
          <div className="h-4 w-24 bg-zinc-200 rounded animate-pulse" />
          <div className="h-4 w-24 bg-zinc-200 rounded animate-pulse" />
        </div>
      </footer>
    </main>
  );
}
