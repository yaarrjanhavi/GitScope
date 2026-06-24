"use client";

import React, { useState } from "react";
import { Check, Flame, Clock, Award, CheckSquare, Square } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface CanIBuildThisProps {
  skills: string[];
  learningTime: string;
  experience: "Beginner" | "Intermediate" | "Advanced";
}

export default function CanIBuildThis({ skills, learningTime, experience }: CanIBuildThisProps) {
  // Store user checked skills
  const [checkedSkills, setCheckedSkills] = useState<Record<string, boolean>>({});

  const toggleSkill = (skill: string) => {
    setCheckedSkills(prev => ({
      ...prev,
      [skill]: !prev[skill]
    }));
  };

  const checkedCount = Object.values(checkedSkills).filter(Boolean).length;
  const matchPercentage = skills.length > 0 ? Math.round((checkedCount / skills.length) * 100) : 100;

  const getMatchMessage = (pct: number) => {
    if (pct === 100) return "Ready to contribute! Excellent match.";
    if (pct >= 50) return "Good progress! A few skills remaining.";
    return "Study needed. Check skills to evaluate match.";
  };

  return (
    <Card className="border-border bg-slate-900/40 relative overflow-hidden">
      
      <CardHeader>
        <div className="flex items-center gap-2 text-primary font-mono text-xs font-semibold uppercase tracking-wider">
          <Flame className="w-3.5 h-3.5" />
          Skill Match Engine
        </div>
        <CardTitle className="text-xl font-bold font-sans text-slate-100 mt-1">
          Can I Build This?
        </CardTitle>
      </CardHeader>

      <CardContent className="flex flex-col gap-6">
        
        {/* Core requirements summary row */}
        <div className="grid grid-cols-2 gap-4 border border-border/20 p-4 rounded-lg bg-slate-950/20 font-mono text-xs">
          <div className="flex items-start gap-2">
            <Clock className="w-4 h-4 text-primary shrink-0 mt-0.5" />
            <div className="flex flex-col">
              <span className="text-slate-500 font-semibold uppercase tracking-wider text-[10px]">LEARNING TIME</span>
              <span className="text-slate-200 mt-0.5">{learningTime}</span>
            </div>
          </div>
          
          <div className="flex items-start gap-2">
            <Award className="w-4 h-4 text-primary shrink-0 mt-0.5" />
            <div className="flex flex-col">
              <span className="text-slate-500 font-semibold uppercase tracking-wider text-[10px]">EXPERIENCE</span>
              <span className="text-slate-200 mt-0.5">{experience}</span>
            </div>
          </div>
        </div>

        {/* Interactive Skills Checklist */}
        <div className="flex flex-col gap-3">
          <span className="text-xs font-semibold font-mono text-slate-500 uppercase">
            REQUIRED SKILLS (CHECK THOSE YOU HAVE)
          </span>

          <div className="flex flex-col gap-2 bg-slate-950/20 p-3 rounded-lg border border-border/20">
            {skills.map((skill) => {
              const isChecked = !!checkedSkills[skill];
              return (
                <div
                  key={skill}
                  onClick={() => toggleSkill(skill)}
                  className="flex items-center gap-2.5 py-1.5 px-2 rounded hover:bg-slate-900/50 cursor-pointer select-none transition-colors duration-150 group font-mono text-xs"
                >
                  {isChecked ? (
                    <CheckSquare className="w-4 h-4 text-primary shrink-0" />
                  ) : (
                    <Square className="w-4 h-4 text-slate-600 group-hover:text-slate-400 shrink-0" />
                  )}
                  <span className={isChecked ? "text-slate-200" : "text-slate-400"}>
                    {skill}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Dynamic Skill Match Indicator */}
        <div className="flex flex-col gap-2 border-t border-border/20 pt-4 font-mono text-xs">
          <div className="flex justify-between items-center">
            <span className="text-slate-500 font-semibold">SKILL PROFILE MATCH</span>
            <span className="text-primary font-bold">{matchPercentage}%</span>
          </div>
          
          <Progress value={matchPercentage} />
          
          <span className="text-[10px] text-slate-400 italic mt-1 text-center">
            {getMatchMessage(matchPercentage)}
          </span>
        </div>

      </CardContent>
    </Card>
  );
}
