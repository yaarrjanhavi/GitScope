"use client";

import React from "react";
import { Sparkles, Terminal, BookOpen, Layers } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

interface AIExplanationProps {
  explanation: {
    whatItDoes: string;
    beginner: string;
    intermediate: string;
    expert: string;
  };
}

export default function AIExplanation({ explanation }: AIExplanationProps) {
  return (
    <Card className="border-border bg-slate-900/40 relative overflow-hidden">
      
      {/* Glow Effect */}
      <div className="absolute top-0 right-0 w-[150px] h-[150px] cyan-radial opacity-30 pointer-events-none" />

      <CardHeader className="border-b border-border/30 pb-4">
        <div className="flex items-center gap-2 text-primary font-mono text-xs font-semibold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          AI Code Intelligence
        </div>
        <CardTitle className="text-xl font-bold font-sans text-slate-100 mt-1">
          What Does This Repository Do?
        </CardTitle>
      </CardHeader>
      
      <CardContent className="p-6 flex flex-col gap-6">
        
        {/* Core Summary */}
        <p className="text-sm md:text-base leading-relaxed text-slate-200 border-l border-primary/40 pl-4">
          {explanation.whatItDoes}
        </p>

        {/* Tabbed Explanation levels */}
        <div className="flex flex-col gap-3 mt-2">
          <span className="text-xs font-semibold font-mono text-slate-500 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5" />
            SELECT TARGET AUDIENCE LEVEL
          </span>

          <Tabs defaultValue="beginner" className="w-full">
            <TabsList className="mb-4">
              <TabsTrigger value="beginner">
                <BookOpen className="w-3.5 h-3.5 mr-1.5" />
                Beginner
              </TabsTrigger>
              <TabsTrigger value="intermediate">
                <Terminal className="w-3.5 h-3.5 mr-1.5" />
                Intermediate
              </TabsTrigger>
              <TabsTrigger value="expert">
                <Sparkles className="w-3.5 h-3.5 mr-1.5" />
                Expert
              </TabsTrigger>
            </TabsList>

            {/* Beginner tab content */}
            <TabsContent value="beginner" className="bg-slate-950/30 border border-border/30 p-4 rounded-lg font-mono text-sm text-slate-300 leading-relaxed min-h-[100px]">
              <div className="flex items-start gap-2.5">
                <span className="text-primary font-bold text-xs select-none mt-0.5">&gt;</span>
                <p>{explanation.beginner}</p>
              </div>
            </TabsContent>

            {/* Intermediate tab content */}
            <TabsContent value="intermediate" className="bg-slate-950/30 border border-border/30 p-4 rounded-lg font-mono text-sm text-slate-300 leading-relaxed min-h-[100px]">
              <div className="flex items-start gap-2.5">
                <span className="text-primary font-bold text-xs select-none mt-0.5">&gt;</span>
                <p>{explanation.intermediate}</p>
              </div>
            </TabsContent>

            {/* Expert tab content */}
            <TabsContent value="expert" className="bg-slate-950/30 border border-border/30 p-4 rounded-lg font-mono text-sm text-slate-300 leading-relaxed min-h-[100px]">
              <div className="flex items-start gap-2.5">
                <span className="text-primary font-bold text-xs select-none mt-0.5">&gt;</span>
                <p>{explanation.expert}</p>
              </div>
            </TabsContent>

          </Tabs>
        </div>

      </CardContent>
    </Card>
  );
}
