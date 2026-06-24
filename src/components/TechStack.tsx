"use client";

import React from "react";
import { Cpu, Terminal, Code, Database, Globe, RefreshCw } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface TechStackProps {
  tech: {
    languages: string[];
    frameworks: string[];
    libraries: string[];
    databases: string[];
    infrastructure: string[];
    cicd: string[];
  };
}

export default function TechStack({ tech }: TechStackProps) {
  // Utility renderer to print badges for a category
  const renderBadges = (title: string, list: string[], icon: React.ReactNode, variant: "cyan" | "default" | "success" | "warning") => {
    if (!list || list.length === 0) return null;

    return (
      <div className="flex flex-col gap-2 border-b border-border/20 pb-4 last:border-0 last:pb-0">
        <span className="text-xs font-mono font-semibold text-slate-500 flex items-center gap-1.5 uppercase">
          {icon}
          {title}
        </span>
        <div className="flex flex-wrap gap-2 mt-1">
          {list.map((item) => (
            <Badge key={item} variant={variant} className="text-[11px]">
              {item}
            </Badge>
          ))}
        </div>
      </div>
    );
  };

  const hasAnyTech = 
    (tech.languages?.length || 0) +
    (tech.frameworks?.length || 0) +
    (tech.libraries?.length || 0) +
    (tech.databases?.length || 0) +
    (tech.infrastructure?.length || 0) +
    (tech.cicd?.length || 0) > 0;

  return (
    <Card className="border-border bg-slate-900/40">
      <CardHeader>
        <div className="flex items-center gap-2 text-primary font-mono text-xs font-semibold uppercase tracking-wider">
          <Cpu className="w-3.5 h-3.5" />
          Stack Profiler
        </div>
        <CardTitle className="text-xl font-bold font-sans text-slate-100 mt-1">
          Tech Stack Detection
        </CardTitle>
      </CardHeader>

      <CardContent className="flex flex-col gap-4">
        {hasAnyTech ? (
          <>
            {renderBadges("Programming Languages", tech.languages, <Code className="w-3.5 h-3.5" />, "cyan")}
            {renderBadges("Frameworks", tech.frameworks, <Globe className="w-3.5 h-3.5" />, "success")}
            {renderBadges("Libraries & Tools", tech.libraries, <Terminal className="w-3.5 h-3.5" />, "default")}
            {renderBadges("Databases & Storage", tech.databases, <Database className="w-3.5 h-3.5" />, "warning")}
            {renderBadges("Infrastructure", tech.infrastructure, <Cpu className="w-3.5 h-3.5" />, "default")}
            {renderBadges("CI/CD Automation", tech.cicd, <RefreshCw className="w-3.5 h-3.5 animate-spin-slow" />, "default")}
          </>
        ) : (
          <p className="text-slate-500 font-mono text-xs text-center py-4">
            No specific technologies detected in configuration files.
          </p>
        )}
      </CardContent>
    </Card>
  );
}
