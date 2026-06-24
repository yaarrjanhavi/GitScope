"use client";

import React from "react";
import { FolderGit2, Info } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface SimilarRepoDetail {
  name: string;
  similarity: number;
  description: string;
}

interface SimilarRepositoriesProps {
  repos: SimilarRepoDetail[];
}

export default function SimilarRepositories({ repos }: SimilarRepositoriesProps) {
  return (
    <Card className="border-border bg-slate-900/40">
      
      <CardHeader>
        <div className="flex items-center gap-2 text-primary font-mono text-xs font-semibold uppercase tracking-wider">
          <FolderGit2 className="w-3.5 h-3.5" />
          Related Clusters
        </div>
        <CardTitle className="text-xl font-bold font-sans text-slate-100 mt-1">
          Similar Repositories
        </CardTitle>
      </CardHeader>

      <CardContent className="flex flex-col gap-4">
        {repos && repos.length > 0 ? (
          repos.map((repo) => (
            <div
              key={repo.name}
              className="flex flex-col gap-2 border border-border/20 p-3 rounded-lg bg-slate-950/20 font-mono text-xs hover:border-primary/30 transition-all duration-200"
            >
              {/* Repo link & Title */}
              <div className="flex justify-between items-center">
                <a
                  href={`https://github.com/${repo.name}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-slate-200 hover:text-primary transition-colors flex items-center gap-1.5"
                >
                  <FolderGit2 className="w-3.5 h-3.5 text-primary shrink-0" />
                  {repo.name}
                </a>
                <span className="text-[10px] text-slate-500 font-semibold">{repo.similarity}% match</span>
              </div>

              {/* Similarity rating progress meter */}
              <Progress value={repo.similarity} className="h-1" />

              {/* Description */}
              <p className="text-slate-400 leading-relaxed text-[11px] mt-1 italic pl-2 border-l border-slate-700/60">
                {repo.description}
              </p>

            </div>
          ))
        ) : (
          <p className="text-slate-500 font-mono text-xs text-center py-4">
            No similar repositories found.
          </p>
        )}
      </CardContent>
    </Card>
  );
}
