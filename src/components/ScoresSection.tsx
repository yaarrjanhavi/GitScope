"use client";

import React, { useEffect, useState } from "react";
import { Activity, ShieldAlert, Zap, Compass, Info } from "lucide-react";
import { motion } from "framer-motion";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

interface ScoresSectionProps {
  healthScore: number;
  beginner: {
    score: number;
    reasoning: string;
  };
  complexity: {
    level: "Beginner" | "Intermediate" | "Advanced";
    reasoning: string;
  };
  commitCount: number;
  openIssues: number;
  forks: number;
  stars: number;
}

export default function ScoresSection({
  healthScore,
  beginner,
  complexity,
  commitCount,
  openIssues,
  forks,
  stars
}: ScoresSectionProps) {
  const [animatedHealth, setAnimatedHealth] = useState(0);
  const [animatedFriendliness, setAnimatedFriendliness] = useState(0);

  useEffect(() => {
    // Basic counter rolling animation
    const healthTimeout = setTimeout(() => setAnimatedHealth(healthScore), 200);
    const friendTimeout = setTimeout(() => setAnimatedFriendliness(beginner.score), 400);
    return () => {
      clearTimeout(healthTimeout);
      clearTimeout(friendTimeout);
    };
  }, [healthScore, beginner.score]);

  // Compute circular SVG coordinates
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (animatedHealth / 100) * circumference;

  // Complexity level visual tags
  const getComplexityColor = (level: string) => {
    switch (level) {
      case "Beginner": return "text-emerald-400 bg-emerald-500/10 border-emerald-500/30";
      case "Intermediate": return "text-amber-400 bg-amber-500/10 border-amber-500/30";
      case "Advanced": return "text-rose-400 bg-rose-500/10 border-rose-500/30";
      default: return "text-primary bg-primary/10 border-primary/30";
    }
  };

  return (
    <div className="flex flex-col gap-8">
      
      {/* 1. Repository Health Card */}
      <Card className="border-border bg-slate-900/40 relative overflow-hidden flex flex-col items-center">
        <div className="absolute top-0 left-0 w-[120px] h-[120px] cyan-radial opacity-20 pointer-events-none" />
        
        <CardHeader className="w-full pb-2">
          <div className="flex items-center gap-2 text-primary font-mono text-xs font-semibold uppercase tracking-wider">
            <Activity className="w-3.5 h-3.5" />
            Repository Health Status
          </div>
          <CardTitle className="text-lg font-bold font-sans text-slate-100 mt-1">
            Health Score
          </CardTitle>
        </CardHeader>

        <CardContent className="w-full flex flex-col items-center justify-center py-6 gap-4">
          
          {/* Radial SVG Gauge */}
          <div className="relative w-36 h-36 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              {/* Background circle */}
              <circle
                cx="72"
                cy="72"
                r={radius}
                className="stroke-slate-800"
                strokeWidth="10"
                fill="transparent"
              />
              {/* Foreground circle */}
              <motion.circle
                cx="72"
                cy="72"
                r={radius}
                className="stroke-primary"
                strokeWidth="10"
                fill="transparent"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute flex flex-col items-center justify-center">
              <span className="text-3xl font-extrabold font-mono text-slate-100 text-glow">
                {animatedHealth}
              </span>
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider mt-0.5">
                of 100
              </span>
            </div>
          </div>

          {/* Health Metrics Info */}
          <div className="w-full border-t border-border/20 pt-4 grid grid-cols-2 gap-4 text-center text-xs font-mono">
            <div className="flex flex-col gap-0.5 border-r border-border/20">
              <span className="text-slate-500">Commits (30d)</span>
              <span className="font-bold text-slate-200">{commitCount}</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-slate-500">Issues Ratio</span>
              <span className="font-bold text-slate-200">
                {stars > 0 ? ((openIssues / stars) * 100).toFixed(1) : "0.0"}%
              </span>
            </div>
          </div>

        </CardContent>
      </Card>

      {/* 2. Beginner Friendliness Card */}
      <Card className="border-border bg-slate-900/40">
        <CardHeader className="pb-2">
          <div className="flex items-center gap-2 text-primary font-mono text-xs font-semibold uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5" />
            Accessibility Audit
          </div>
          <CardTitle className="text-lg font-bold font-sans text-slate-100 mt-1 flex items-center justify-between">
            <span>Beginner Friendliness</span>
            <span className="text-primary font-mono text-xl text-glow">{animatedFriendliness.toFixed(1)}/10</span>
          </CardTitle>
        </CardHeader>

        <CardContent className="flex flex-col gap-3 font-mono text-xs">
          {/* Progress fill */}
          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${beginner.score * 10}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="h-full bg-primary shadow-[0_0_10px_rgba(6,182,212,0.4)]"
            />
          </div>
          <p className="text-slate-300 leading-relaxed mt-2 text-justify">
            {beginner.reasoning}
          </p>
        </CardContent>
      </Card>

      {/* 3. Complexity Rating Card */}
      <Card className="border-border bg-slate-900/40">
        <CardHeader className="pb-2">
          <div className="flex items-center gap-2 text-primary font-mono text-xs font-semibold uppercase tracking-wider">
            <Zap className="w-3.5 h-3.5" />
            Architecture Weight
          </div>
          <CardTitle className="text-lg font-bold font-sans text-slate-100 mt-1 flex items-center justify-between">
            <span>Complexity Score</span>
            <span className={`px-2.5 py-0.5 text-xs font-mono font-bold rounded border ${getComplexityColor(complexity.level)}`}>
              {complexity.level}
            </span>
          </CardTitle>
        </CardHeader>

        <CardContent className="flex flex-col gap-3 font-mono text-xs">
          <p className="text-slate-300 leading-relaxed text-justify">
            {complexity.reasoning}
          </p>
        </CardContent>
      </Card>

    </div>
  );
}
