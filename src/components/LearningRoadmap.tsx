"use client";

import React, { useState } from "react";
import { Map, CheckCircle2, Circle } from "lucide-react";
import { motion } from "framer-motion";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

interface RoadmapStep {
  step: number;
  title: string;
  description: string;
}

interface LearningRoadmapProps {
  roadmap: RoadmapStep[];
}

export default function LearningRoadmap({ roadmap }: LearningRoadmapProps) {
  const [completedSteps, setCompletedSteps] = useState<Record<number, boolean>>({});

  const toggleStep = (stepNumber: number) => {
    setCompletedSteps(prev => ({
      ...prev,
      [stepNumber]: !prev[stepNumber]
    }));
  };

  return (
    <Card className="border-border bg-slate-900/40">
      
      <CardHeader>
        <div className="flex items-center gap-2 text-primary font-mono text-xs font-semibold uppercase tracking-wider">
          <Map className="w-3.5 h-3.5" />
          Onboarding Blueprint
        </div>
        <CardTitle className="text-xl font-bold font-sans text-slate-100 mt-1">
          Learning Roadmap
        </CardTitle>
      </CardHeader>

      <CardContent className="pt-2">
        <div className="relative pl-6 border-l border-border/60 ml-3 space-y-8 py-2">
          
          {roadmap.map((item, index) => {
            const isCompleted = !!completedSteps[item.step];
            
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="relative flex flex-col gap-1 cursor-pointer group select-none"
                onClick={() => toggleStep(item.step)}
              >
                
                {/* Timeline node */}
                <div className="absolute -left-[35px] top-1 flex items-center justify-center bg-background rounded-full transition-transform duration-200 group-hover:scale-110">
                  {isCompleted ? (
                    <CheckCircle2 className="w-5.5 h-5.5 text-primary fill-primary/10 shadow-[0_0_10px_rgba(6,182,212,0.4)]" />
                  ) : (
                    <div className="w-5.5 h-5.5 rounded-full border-2 border-border group-hover:border-primary/65 flex items-center justify-center font-mono text-[9px] font-bold text-slate-500 group-hover:text-primary transition-colors bg-slate-950">
                      {item.step}
                    </div>
                  )}
                </div>

                {/* Step title */}
                <h4 className={`text-base font-semibold font-sans transition-colors duration-200 ${
                  isCompleted ? "text-slate-400 line-through decoration-primary/30" : "text-slate-200 group-hover:text-primary"
                }`}>
                  {item.title}
                </h4>

                {/* Step description */}
                <p className={`text-xs font-mono transition-colors duration-200 leading-relaxed ${
                  isCompleted ? "text-slate-600" : "text-slate-400"
                }`}>
                  {item.description}
                </p>

              </motion.div>
            );
          })}

        </div>
      </CardContent>
    </Card>
  );
}
