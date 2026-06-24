"use client";

import React from "react";
import { Star, GitFork, Users, AlertCircle, Calendar, Code, ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/card";
import { formatNumber, formatDate } from "@/lib/utils";
import { GitHubRepoDetails } from "@/lib/github";

interface RepositoryOverviewProps {
  details: GitHubRepoDetails;
}

export default function RepositoryOverview({ details }: RepositoryOverviewProps) {
  const repoUrl = `https://github.com/${details.fullName}`;

  return (
    <Card className="p-6 md:p-8 bg-slate-950/40 border-border/80">
      
      {/* Name and External Link Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-slate-400 font-mono text-sm">
            <span>{details.owner}</span>
            <span>/</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold font-sans text-slate-100 flex items-center gap-2 mt-1">
            {details.name}
          </h2>
        </div>
        
        <a
          href={repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-slate-900 text-xs font-mono font-semibold text-slate-300 hover:text-primary hover:border-primary/50 transition-all duration-200 w-fit self-start md:self-center"
        >
          View on GitHub
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Description */}
      <p className="text-sm md:text-base text-slate-300 font-mono mt-4 max-w-4xl leading-relaxed border-l-2 border-primary/30 pl-4 py-1">
        {details.description}
      </p>

      {/* Basic Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mt-8 pt-6 border-t border-border/40">
        
        {/* Stars */}
        <div className="flex flex-col gap-1 border border-border/20 bg-slate-900/10 p-3 rounded-lg hover:bg-slate-900/30 transition-all duration-200">
          <span className="flex items-center gap-1.5 text-slate-500 font-mono text-xs">
            <Star className="w-3.5 h-3.5 text-amber-500" />
            Stars
          </span>
          <span className="text-lg font-bold font-sans text-slate-100">{formatNumber(details.stars)}</span>
        </div>

        {/* Forks */}
        <div className="flex flex-col gap-1 border border-border/20 bg-slate-900/10 p-3 rounded-lg hover:bg-slate-900/30 transition-all duration-200">
          <span className="flex items-center gap-1.5 text-slate-500 font-mono text-xs">
            <GitFork className="w-3.5 h-3.5 text-sky-400" />
            Forks
          </span>
          <span className="text-lg font-bold font-sans text-slate-100">{formatNumber(details.forks)}</span>
        </div>

        {/* Primary Language */}
        <div className="flex flex-col gap-1 border border-border/20 bg-slate-900/10 p-3 rounded-lg hover:bg-slate-900/30 transition-all duration-200">
          <span className="flex items-center gap-1.5 text-slate-500 font-mono text-xs">
            <Code className="w-3.5 h-3.5 text-primary" />
            Language
          </span>
          <span className="text-lg font-bold font-sans text-slate-100 truncate">{details.language}</span>
        </div>

        {/* Contributors */}
        <div className="flex flex-col gap-1 border border-border/20 bg-slate-900/10 p-3 rounded-lg hover:bg-slate-900/30 transition-all duration-200">
          <span className="flex items-center gap-1.5 text-slate-500 font-mono text-xs">
            <Users className="w-3.5 h-3.5 text-indigo-400" />
            Contributors
          </span>
          <span className="text-lg font-bold font-sans text-slate-100">{details.contributorsCount}+</span>
        </div>

        {/* Open Issues */}
        <div className="flex flex-col gap-1 border border-border/20 bg-slate-900/10 p-3 rounded-lg hover:bg-slate-900/30 transition-all duration-200">
          <span className="flex items-center gap-1.5 text-slate-500 font-mono text-xs">
            <AlertCircle className="w-3.5 h-3.5 text-emerald-400" />
            Open Issues
          </span>
          <span className="text-lg font-bold font-sans text-slate-100">{formatNumber(details.openIssues)}</span>
        </div>

        {/* Last Updated */}
        <div className="flex flex-col gap-1 border border-border/20 bg-slate-900/10 p-3 rounded-lg hover:bg-slate-900/30 transition-all duration-200 col-span-2 md:col-span-1">
          <span className="flex items-center gap-1.5 text-slate-500 font-mono text-xs">
            <Calendar className="w-3.5 h-3.5 text-rose-400" />
            Updated
          </span>
          <span className="text-sm font-bold font-sans text-slate-100 pt-0.5 truncate">{formatDate(details.updatedAt)}</span>
        </div>

      </div>
    </Card>
  );
}
