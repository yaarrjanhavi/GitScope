"use client";

import React from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Cpu, Loader2 } from "lucide-react";

export default function LoadingState() {
  return (
    <div className="w-full flex flex-col gap-8">
      
      {/* Loading Status Indicator */}
      <div className="flex items-center justify-between border-b border-border/40 pb-6">
        <div className="flex items-center gap-3 font-mono text-sm text-primary">
          <Loader2 className="w-4 h-4 animate-spin" />
          <span>Deploying intelligence engines... parsing repository structure...</span>
        </div>
        <Skeleton className="h-6 w-32 bg-slate-800" />
      </div>

      {/* Overview Block Skeleton */}
      <div className="border border-border/40 bg-slate-900/30 p-6 rounded-xl flex flex-col gap-4">
        <div className="flex justify-between items-start">
          <div className="flex flex-col gap-2">
            <Skeleton className="h-8 w-64 bg-slate-800" />
            <Skeleton className="h-4 w-96 bg-slate-800" />
          </div>
          <div className="flex gap-2">
            <Skeleton className="h-8 w-24 bg-slate-800" />
            <Skeleton className="h-8 w-24 bg-slate-800" />
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mt-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="flex flex-col gap-1.5 border border-border/20 p-3 rounded-lg">
              <Skeleton className="h-4 w-12 bg-slate-800" />
              <Skeleton className="h-6 w-20 bg-slate-800" />
            </div>
          ))}
        </div>
      </div>

      {/* Grid Content Skeletons */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column Skeletons */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          
          {/* Explanation Skeleton */}
          <div className="border border-border/40 p-6 rounded-xl flex flex-col gap-4">
            <Skeleton className="h-6 w-48 bg-slate-800" />
            <Skeleton className="h-4 w-full bg-slate-800" />
            <Skeleton className="h-4 w-[90%] bg-slate-800" />
            <div className="flex gap-2 mt-4">
              <Skeleton className="h-8 w-20 bg-slate-800" />
              <Skeleton className="h-8 w-24 bg-slate-800" />
              <Skeleton className="h-8 w-20 bg-slate-800" />
            </div>
            <Skeleton className="h-16 w-full bg-slate-800 mt-2" />
          </div>

          {/* Tech Stack Skeleton */}
          <div className="border border-border/40 p-6 rounded-xl flex flex-col gap-4">
            <Skeleton className="h-6 w-40 bg-slate-800" />
            <div className="flex flex-wrap gap-2">
              {Array.from({ length: 12 }).map((_, i) => (
                <Skeleton key={i} className="h-6 w-16 bg-slate-800" />
              ))}
            </div>
          </div>

          {/* Roadmap Skeleton */}
          <div className="border border-border/40 p-6 rounded-xl flex flex-col gap-4">
            <Skeleton className="h-6 w-44 bg-slate-800" />
            <div className="flex flex-col gap-6 pl-4 border-l border-slate-800 mt-2">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="relative flex flex-col gap-1.5 pl-6">
                  <div className="absolute -left-[23px] top-1.5 w-3.5 h-3.5 rounded-full bg-slate-800 border border-slate-700" />
                  <Skeleton className="h-4 w-40 bg-slate-800" />
                  <Skeleton className="h-3 w-72 bg-slate-800" />
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column Skeletons */}
        <div className="flex flex-col gap-8">
          
          {/* Health Gauge Skeletons */}
          <div className="border border-border/40 p-6 rounded-xl flex flex-col gap-4 items-center">
            <Skeleton className="h-6 w-32 bg-slate-800 self-start" />
            <div className="relative w-36 h-36 flex items-center justify-center rounded-full border border-slate-800 mt-4">
              <Skeleton className="w-28 h-28 rounded-full bg-slate-800" />
            </div>
            <Skeleton className="h-4 w-28 bg-slate-800 mt-2" />
          </div>

          {/* Can I Build This Skeleton */}
          <div className="border border-border/40 p-6 rounded-xl flex flex-col gap-4">
            <Skeleton className="h-6 w-36 bg-slate-800" />
            <Skeleton className="h-8 w-full bg-slate-800" />
            <div className="flex justify-between items-center mt-2 border-t border-slate-800/50 pt-4">
              <Skeleton className="h-4 w-20 bg-slate-800" />
              <Skeleton className="h-4 w-20 bg-slate-800" />
            </div>
          </div>

          {/* Important Files Skeleton */}
          <div className="border border-border/40 p-6 rounded-xl flex flex-col gap-4">
            <Skeleton className="h-6 w-40 bg-slate-800" />
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex flex-col gap-1 border-b border-slate-800/40 pb-3 last:border-0 last:pb-0">
                <Skeleton className="h-4 w-24 bg-slate-800" />
                <Skeleton className="h-3 w-48 bg-slate-800" />
              </div>
            ))}
          </div>

        </div>

      </div>

    </div>
  );
}
