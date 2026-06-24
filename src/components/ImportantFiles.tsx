"use client";

import React, { useState } from "react";
import { FileCode2, ChevronDown, ChevronUp, AlertCircle } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ImportantFileDetail {
  name: string;
  purpose: string;
  importance: "High" | "Medium" | "Low";
  beginnerTakeaway: string;
}

interface ImportantFilesProps {
  files: ImportantFileDetail[];
}

export default function ImportantFiles({ files }: ImportantFilesProps) {
  // Store index of expanded file description
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  const getImportanceVariant = (level: string) => {
    switch (level) {
      case "High": return "destructive"; // red/rose text
      case "Medium": return "warning"; // amber text
      default: return "outline";
    }
  };

  return (
    <Card className="border-border bg-slate-900/40">
      
      <CardHeader>
        <div className="flex items-center gap-2 text-primary font-mono text-xs font-semibold uppercase tracking-wider">
          <FileCode2 className="w-3.5 h-3.5" />
          Config Inspector
        </div>
        <CardTitle className="text-xl font-bold font-sans text-slate-100 mt-1">
          Important Files Analysis
        </CardTitle>
      </CardHeader>

      <CardContent className="flex flex-col gap-3">
        {files.map((file, idx) => {
          const isExpanded = expandedIndex === idx;

          return (
            <div
              key={file.name}
              className="border border-border/20 rounded-lg bg-slate-950/20 overflow-hidden transition-all duration-200"
            >
              
              {/* Header Title Click Area */}
              <div
                onClick={() => toggleExpand(idx)}
                className="flex items-center justify-between p-3 cursor-pointer hover:bg-slate-900/40 transition-colors"
              >
                <div className="flex items-center gap-2 font-mono text-xs text-slate-200 truncate pr-2">
                  <FileCode2 className="w-4 h-4 text-primary shrink-0" />
                  <span className="font-bold truncate">{file.name}</span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Badge variant={getImportanceVariant(file.importance)} className="text-[9px] py-0 px-1.5 h-4">
                    {file.importance}
                  </Badge>
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-slate-500" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-500" />
                  )}
                </div>
              </div>

              {/* Collapsible content details */}
              {isExpanded && (
                <div className="px-3 pb-3 border-t border-border/10 pt-2 flex flex-col gap-3 font-mono text-xs">
                  
                  {/* Purpose */}
                  <div className="flex flex-col gap-0.5">
                    <span className="text-slate-500 text-[10px] font-semibold uppercase tracking-wider">PURPOSE:</span>
                    <p className="text-slate-300 leading-relaxed">{file.purpose}</p>
                  </div>
                  
                  {/* Beginner Takeaway */}
                  <div className="flex flex-col gap-1 bg-slate-900/30 border-l border-primary/40 p-2 rounded">
                    <span className="text-primary text-[10px] font-semibold uppercase tracking-wider flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      Beginner Takeaway:
                    </span>
                    <p className="text-slate-300 leading-relaxed italic">{file.beginnerTakeaway}</p>
                  </div>

                </div>
              )}

            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
